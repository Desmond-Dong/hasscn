"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["4c8"],{ykJ2(e,s,r){r.N(s);var t=r.r("X1"),n=r.r("l");function i(e){let s={a:"a",code:"code",h2:"h2",h3:"h3",img:"img",p:"p",pre:"pre",span:"span",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",...n.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.a,{href:"https://www.iammeter.com/",rel:"noopener noreferrer",target:"_blank",children:"IAMMETER"})," 同时提供双向单相电能表（",(0,t.jsx)(s.a,{href:"https://www.iammeter.com/products/single-phase-meter",rel:"noopener noreferrer",target:"_blank",children:"WEM3080"}),"）和双向三相电能监测仪（",(0,t.jsx)(s.a,{href:"https://www.iammeter.com/products/three-phase-meter",rel:"noopener noreferrer",target:"_blank",children:"WEM3080T"}),`）。两者都可以集成到 Home Assistant 中。
`,(0,t.jsx)(s.a,{href:"https://www.iammeter.com/products/3phase-meter-3050t",rel:"noopener noreferrer",target:"_blank",children:"WEM3050T"}),` 是 IAMMETER 于 2023 年 11 月发布的最新三相/分相电能表。
WEM3050T 几乎提供了 WEM3080T 的所有功能，唯一例外是云服务。
WEM3050T 可以通过 WEM3080T 支持的`,(0,t.jsx)(s.a,{href:"https://community.home-assistant.io/t/485520",rel:"noopener noreferrer",target:"_blank",children:"所有方法"}),`集成到 Home Assistant 中。
由于默认没有云服务，WEM3050T 比 WEM3080T 便宜得多。`]}),`
`,(0,t.jsxs)(s.h2,{id:"配置",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,t.jsxs)(s.p,{children:["要在您的安装中使用此集成，请将以下内容添加到您的 ",(0,t.jsx)(s.code,{children:"configuration.yaml"}),` 文件中。
更改 `,(0,t.jsx)(s.code,{children:"configuration.yaml"})," 文件后，",(0,t.jsx)(s.a,{href:"/home-assistant/docs/configuration/index.html#reloading-the-configuration-to-apply-changes",children:"重启 Home Assistant"})," 以应用更改。  该集成现在显示在集成页面的 ",(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 下方。其实体列在集成卡片本身以及 ",(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Entities in your Home Assistant instance."})})," 标签页上。"]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,t.jsxs)(s.code,{children:[(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"sensor"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"platform"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" iammeter"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    host"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" IP_ADDRESS_OF_HOST"})]})]})})}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,t.jsxs)(s.code,{children:[(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"host"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 您的 IAMMETER 的 IP 地址。"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"port"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 您的 IAMMETER 的端口。"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 80"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" integer"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 传感器实体的名称。"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" IamMeter"})]})]})})}),`
`,(0,t.jsxs)(s.h2,{id:"传感器",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,t.jsx)(s.p,{children:"库中可用的传感器："}),`
`,(0,t.jsxs)(s.h3,{id:"单相电能表wem3080wem3162",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#单相电能表wem3080wem3162",children:"#"}),"单相电能表（WEM3080/WEM3162）"]}),`



































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"name"}),(0,t.jsx)(s.th,{children:"单位"}),(0,t.jsx)(s.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"wem3080_voltage"}),(0,t.jsx)(s.td,{children:"V"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"电压。"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"wem3080_current"}),(0,t.jsx)(s.td,{children:"A"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"电流。"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"wem3080_power"}),(0,t.jsx)(s.td,{children:"W"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"有功功率。"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"wem3080_importenergy"}),(0,t.jsx)(s.td,{children:"kWh"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"从电网消耗的电能"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"wem3080_exportgrid"}),(0,t.jsx)(s.td,{children:"kWh"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"输出到电网的电能"})]})]})]}),`
`,(0,t.jsxs)(s.h3,{id:"三相电能表wem3080t",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#三相电能表wem3080t",children:"#"}),"三相电能表（WEM3080T）"]}),`





























































































































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"name"}),(0,t.jsx)(s.th,{children:"单位"}),(0,t.jsx)(s.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"wem3080t_voltage_a"}),(0,t.jsx)(s.td,{children:"V"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"A 相电压"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"wem3080t_current_a"}),(0,t.jsx)(s.td,{children:"A"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"A 相电流"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"wem3080t_power_a"}),(0,t.jsx)(s.td,{children:"W"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"A 相有功功率"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"wem3080t_importenergy_a"}),(0,t.jsx)(s.td,{children:"kWh"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"A 相输入电能"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"wem3080t_exportgrid_a"}),(0,t.jsx)(s.td,{children:"kWh"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"A 相输出电能"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"wem3080t_frequency_a"}),(0,t.jsx)(s.td,{children:"Hz"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"A 相频率"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"wem3080t_pf_a"}),(0,t.jsx)(s.td,{}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"A 相功率因数"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{}),(0,t.jsx)(s.td,{}),(0,t.jsx)(s.td,{style:{textAlign:"left"}})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"wem3080t_voltage_b"}),(0,t.jsx)(s.td,{children:"V"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"B 相电压"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"wem3080t_current_b"}),(0,t.jsx)(s.td,{children:"A"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"B 相电流"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"wem3080t_power_b"}),(0,t.jsx)(s.td,{children:"W"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"B 相有功功率"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"wem3080t_importenergy_b"}),(0,t.jsx)(s.td,{children:"kWh"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"B 相输入电能"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"wem3080t_exportgrid_b"}),(0,t.jsx)(s.td,{children:"kWh"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"B 相输出电能"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"wem3080t_frequency_b"}),(0,t.jsx)(s.td,{children:"Hz"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"B 相频率"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"wem3080t_pf_b"}),(0,t.jsx)(s.td,{}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"B 相功率因数"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{}),(0,t.jsx)(s.td,{}),(0,t.jsx)(s.td,{style:{textAlign:"left"}})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"wem3080t_voltage_c"}),(0,t.jsx)(s.td,{children:"V"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"C 相电压"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"wem3080t_current_c"}),(0,t.jsx)(s.td,{children:"A"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"C 相电流"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"wem3080t_power_c"}),(0,t.jsx)(s.td,{children:"W"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"C 相有功功率"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"wem3080t_importenergy_c"}),(0,t.jsx)(s.td,{children:"kWh"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"C 相输入电能"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"wem3080t_exportgrid_c"}),(0,t.jsx)(s.td,{children:"kWh"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"C 相输出电能"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"wem3080t_frequency_c"}),(0,t.jsx)(s.td,{children:"Hz"}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"C 相频率"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"wem3080t_pf_c"}),(0,t.jsx)(s.td,{}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"C 相功率因数"})]})]})]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fiammeter.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"单相电能表wem3080wem3162",text:"单相电能表（WEM3080/WEM3162）",depth:3},{id:"三相电能表wem3080t",text:"三相电能表（WEM3080T）",depth:3}],title:"IamMeter",headingTitle:"",frontmatter:{title:"IamMeter",ha_release:.107,ha_domain:"iammeter",related:[{docs:"/docs/configuration/"},{title:"配置文件"}],ha_category:["Meters & monitoring"],ha_iot_class:"Local Polling",ha_quality_scale:"legacy",ha_codeowners:["@lewei50","@IAMMETER","@miwyf"],ha_platforms:["sensor"],description:"在 Home Assistant 中集成 IAMMETER 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中集成 IAMMETER 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);