"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["lm2"],{Dg(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),d=r.r("A");function t(s){let e={a:"a",code:"code",details:"details",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"太阳（Sun）"}),"集成 会根据您配置的家庭位置计算与太阳相关的时间，例如日出、日落、黎明和黄昏。这意味着所有基于时间的计算和触发器都将针对您在",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/basic/index.html",children:"基本配置"}),"中定义的特定位置而准确无误。"]}),`
`,(0,n.jsxs)(e.p,{children:["太阳集成将使用",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/general/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/general.svg",alt:"Open 在 Home Assistant 配置中设置的位置 in your Home Assistant instance."})}),"来跟踪太阳是在地平线之上还是之下。太阳可以在自动化中用作",(0,n.jsx)(e.a,{href:"/docs/automation/trigger/#sun-trigger",children:"带有可选偏移量的触发器来模拟黎明/黄昏"}),"，或用作",(0,n.jsx)(e.a,{href:"/conditions/sun/",children:"带有可选偏移量的条件来测试太阳是否已经落下或升起"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"默认已配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#默认已配置",children:"#"}),"默认已配置"]}),`
`,(0,n.jsxs)(e.p,{children:["此集成默认已配置并安装，因此您无需自行设置，除非您已从 YAML 配置中禁用或删除了 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/default_config/index.html",children:(0,n.jsx)(e.code,{children:"default_config:"})})," 行。"]}),`
`,(0,n.jsx)(e.p,{children:"如果是这种情况，请按照以下步骤进行设置。"}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Sun service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=sun",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`在右下角，选择
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=sun",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Sun"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"yaml-配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-配置",children:"#"}),"YAML 配置"]}),`
`,(0,n.jsxs)(e.p,{children:["或者，您可以通过 YAML 手动配置和设置此集成。要在您的安装中启用太阳集成，请将以下内容添加到您的 ",(0,n.jsx)(e.code,{children:"configuration.yaml"}),` 文件中。
更改 `,(0,n.jsx)(e.code,{children:"configuration.yaml"})," 文件后，",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/index.html#reloading-the-configuration-to-apply-changes",children:"重启 Home Assistant"})," 以应用更改。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"sun"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]})]})})}),`
`,(0,n.jsxs)(e.p,{className:"img",children:[`
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/screenshots/more-info-dialog-sun.png"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"自动化触发器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化触发器",children:"#"}),"自动化触发器"]}),`
`,(0,n.jsxs)(e.p,{children:["Home Assistant 提供了一组专用的太阳触发器，用于日出、日落、黎明、黄昏、太阳正午、太阳子夜、黄金时刻、蓝色时刻、极昼、极夜以及太阳的高度角。完整列表请参见下方的",(0,n.jsx)(e.a,{href:"#list-of-triggers",children:"触发器列表"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["例如，要在日出时运行自动化，请使用 ",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/sun.sunrise/index.html",children:"Sunrise"})," 触发器。在自动化编辑器中，添加一个触发器并搜索 ",(0,n.jsx)(e.strong,{children:"Sunrise"}),"。要在日出之前或之后运行，请在 ",(0,n.jsx)(e.strong,{children:"Offset"})," 下选择 ",(0,n.jsx)(e.strong,{children:"Before"})," 或 ",(0,n.jsx)(e.strong,{children:"After"}),"，然后设置 ",(0,n.jsx)(e.strong,{children:"Duration"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:"在 YAML 中，Sunrise 触发器如下所示："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sun.sunrise"})]})]})})}),`
`,(0,n.jsxs)(e.h3,{id:"经典太阳触发器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#经典太阳触发器",children:"#"}),"经典太阳触发器"]}),`
`,(0,n.jsxs)(e.p,{children:["经典的 ",(0,n.jsx)(e.code,{children:"sun"})," 触发器仍然受支持。它会在太阳升起或落下时做出反应，并带有可选的偏移量。专用触发器提供了更多太阳事件，例如黎明、黄昏和黄金时刻，并允许您在 UI 中将偏移量设置为 ",(0,n.jsx)(e.strong,{children:"Before"})," 或 ",(0,n.jsx)(e.strong,{children:"After"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["经典太阳触发器需要触发器类型 ",(0,n.jsx)(e.code,{children:"sun"})," 和一个事件（",(0,n.jsx)(e.code,{children:"sunset"})," 或 ",(0,n.jsx)(e.code,{children:"sunrise"}),"）："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sun"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    event"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sunrise"})]})]})})}),`
`,(0,n.jsx)(e.p,{children:"以下键可用："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"event"})}),"：必填。",(0,n.jsx)(e.code,{children:"sunrise"})," 或 ",(0,n.jsx)(e.code,{children:"sunset"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"offset"})}),"：可选。相对于太阳事件的时间偏移量，以秒数或 ",(0,n.jsx)(e.code,{children:"HH:MM:SS"})," 格式指定。负值使触发器在太阳事件_之前_做出反应，正值使其在_之后_做出反应。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["例如，如果日出时间是 06:00，而您设置了 ",(0,n.jsx)(e.code,{children:'offset: "-01:00:00"'}),"，则自动化将在 05:00 运行。使用 ",(0,n.jsx)(e.code,{children:'offset: "01:00:00"'})," 时，它将在 07:00 运行。同样的规则也适用于日落。"]}),`
`,(0,n.jsx)(d.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(e.p,{children:[`
由于晨昏蒙影的持续时间全年都在变化，固定的偏移量并不总是在黎明或黄昏前后触发自动化的最佳方式。要获得更精确的黎明或黄昏自动化，请使用 `,(0,n.jsx)(e.a,{href:"/home-assistant/triggers/sun.dawn/index.html",children:"Dawn"})," 或 ",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/sun.dusk/index.html",children:"Dusk"})," 触发器，您可以在其中选择 ",(0,n.jsx)(e.strong,{children:"Twilight type"}),"。要在太阳达到特定角度时做出反应，请使用 ",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/sun.elevation_crossed_threshold/index.html",children:"Sun elevation crossed threshold"})," 触发器。"]})}),`
`,(0,n.jsxs)(e.h3,{id:"太阳高度角触发器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#太阳高度角触发器",children:"#"}),"太阳高度角触发器"]}),`
`,(0,n.jsxs)(e.p,{children:["太阳高度角是太阳与地平线之间的角度。要在太阳达到特定角度时运行自动化，请使用 ",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/sun.elevation_crossed_threshold/index.html",children:"Sun elevation crossed threshold"})," 触发器。要对每次高度角更新做出反应，请改用 ",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/sun.elevation_changed/index.html",children:"Sun elevation changed"})," 触发器。"]}),`
`,(0,n.jsxs)(e.p,{children:["这对于黎明或黄昏前后的自动化非常有用，因为晨昏蒙影的长度在一年中会发生变化。",(0,n.jsx)(e.code,{children:"0"})," 度到 ",(0,n.jsx)(e.code,{children:"-6"})," 度之间的值常用于晨昏蒙影。例如，",(0,n.jsx)(e.code,{children:"-4"})," 度可以作为打开室外照明的实用参考点。"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  trigger: sun.elevation_crossed_threshold"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  options:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    threshold:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      type: below"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      value:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        number: -4"})})]})})}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"维护实体-sunsun",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#维护实体-sunsun",children:"#"}),"维护实体 ",(0,n.jsx)(e.code,{children:"sun.sun"})]}),`

















`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"可能的状态"}),(0,n.jsx)(e.th,{children:"描述"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"above_horizon"})}),(0,n.jsx)(e.td,{children:"当太阳位于地平线之上时。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"below_horizon"})}),(0,n.jsx)(e.td,{children:"当太阳位于地平线之下时。"})]})]})]}),`
`,(0,n.jsxs)(e.h2,{id:"触发器列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器列表",children:"#"}),"触发器列表"]}),`
`,(0,n.jsxs)(e.p,{children:["该集成目前尚未提供任何已记录在案的触发器。请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/index.html",children:"触发器参考"}),"以查看来自其他集成的触发器。"]}),`
`,(0,n.jsxs)(e.h2,{id:"条件列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#条件列表",children:"#"}),"条件列表"]}),`
`,(0,n.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/conditions/index.html",children:"条件参考"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsxs)(e.p,{children:["为了向后兼容，这些传感器也可以作为 ",(0,n.jsx)(e.code,{children:"sun.sun"})," 实体的属性使用。"]}),`









































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"传感器"}),(0,n.jsx)(e.th,{children:"描述"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"Next rising"}),(0,n.jsx)(e.td,{children:"下一次太阳升起的日期和时间（UTC）。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"Next setting"}),(0,n.jsx)(e.td,{children:"下一次太阳落下的日期和时间（UTC）。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"Next dawn"}),(0,n.jsx)(e.td,{children:"下一次黎明的日期和时间（UTC）。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"Next dusk"}),(0,n.jsx)(e.td,{children:"下一次黄昏的日期和时间（UTC）。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"Next noon"}),(0,n.jsx)(e.td,{children:"下一次太阳正午的日期和时间（UTC）。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"Next midnight"}),(0,n.jsx)(e.td,{children:"下一次太阳子夜的日期和时间（UTC）。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"Elevation"}),(0,n.jsx)(e.td,{children:"太阳高度角。这是太阳与地平线之间的角度。负值表示太阳位于地平线之下。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"Azimuth"}),(0,n.jsx)(e.td,{children:"太阳方位角。该角度从正北方向顺时针显示。"})]})]})]}),`
`,(0,n.jsxs)(e.h2,{id:"二进制传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,n.jsxs)(e.p,{children:["为了向后兼容，这些二进制传感器也可以作为 ",(0,n.jsx)(e.code,{children:"sun.sun"})," 实体的属性使用。"]}),`













`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"传感器"}),(0,n.jsx)(e.th,{children:"描述"})]})}),(0,n.jsx)(e.tbody,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"Solar rising"}),(0,n.jsxs)(e.td,{children:["当太阳正在升起时（在太阳子夜之后、太阳正午之前）为 ",(0,n.jsx)(e.code,{children:"on"}),"。"]})]})})]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(t,{...s})}):t(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsun.md"]={toc:[{id:"默认已配置",text:"默认已配置",depth:2},{id:"配置",text:"配置",depth:2},{id:"yaml-配置",text:"YAML 配置",depth:2},{id:"自动化触发器",text:"自动化触发器",depth:2},{id:"经典太阳触发器",text:"经典太阳触发器",depth:3},{id:"太阳高度角触发器",text:"太阳高度角触发器",depth:3},{id:"维护实体-sunsun",text:"维护实体 `sun.sun`",depth:3},{id:"触发器列表",text:"触发器列表",depth:2},{id:"条件列表",text:"条件列表",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:2}],title:"Sun",headingTitle:"",frontmatter:{title:"Sun",ha_release:"pre 0.7",ha_domain:"sun",related:[{docs:"/docs/configuration/"},{title:"配置文件"}],ha_integration_type:"service",ha_category:["Forecasts"],ha_iot_class:"calculated",ha_quality_scale:"internal",ha_config_flow:!0,ha_codeowners:["@home-assistant/core"],ha_platforms:["binary_sensor","sensor"],description:"在 Home Assistant 中跟踪太阳的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中跟踪太阳的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:l})}}]);