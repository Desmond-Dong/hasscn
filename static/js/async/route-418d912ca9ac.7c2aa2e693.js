"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["d4"],{aAZ(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"folder-watcher",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#folder-watcher",children:"#"}),"Folder watcher"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Folder watcher"}),"（文件夹监视器）集成 集成添加了 ",(0,i.jsx)(s.a,{href:"https://pythonhosted.org/watchdog/",rel:"noopener noreferrer",target:"_blank",children:"Watchdog"})," 文件系统监控功能。"]}),`
`,(0,i.jsx)(s.p,{children:"它会为以下受监控的事件类型创建事件实体（entity）："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"closed"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"created"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"deleted"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"modified"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"moved"})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["所配置的文件夹必须添加到 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/homeassistant/index.html#allowlist_external_dirs",children:"allowlist_external_dirs"}),"。请注意，默认情况下文件夹监控是递归的，也就是说子文件夹中的内容也会被监控。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Folder watcher integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=folder_watcher",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["转到 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[`在右下角，选择
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=folder_watcher",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Folder watcher"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"模式",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模式",children:"#"}),"模式"]}),`
`,(0,i.jsxs)(s.p,{children:["可以使用 ",(0,i.jsx)(s.a,{href:"https://docs.python.org/3.6/library/fnmatch.html",rel:"noopener noreferrer",target:"_blank",children:"fnmatch"}),` 进行模式匹配，将文件系统监控限制为仅监控与所配置模式匹配的文件。
例如，要监控特定文件，比如 YAML 和文本文件，可以添加 `,(0,i.jsx)(s.code,{children:"*.yaml"})," 和 ",(0,i.jsx)(s.code,{children:"*.txt"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"自动化",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化",children:"#"}),"自动化"]}),`
`,(0,i.jsx)(s.p,{children:"事件实体包含的属性有："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"event_type"}),"：与过滤器的 ",(0,i.jsx)(s.code,{children:"event_type"})," 匹配（",(0,i.jsx)(s.code,{children:"created"}),"、",(0,i.jsx)(s.code,{children:"moved"}),"、",(0,i.jsx)(s.code,{children:"modified"}),"、",(0,i.jsx)(s.code,{children:"deleted"}),"、",(0,i.jsx)(s.code,{children:"closed"})," 之一）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"path"}),'：文件的完整路径（例如 "/hello/world.txt"）']}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"file"}),'：文件名（例如 "world.txt"）']}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"folder"}),'：文件夹路径（例如 "/hello"）']}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["当 ",(0,i.jsx)(s.code,{children:"event_type"})," 为 ",(0,i.jsx)(s.code,{children:"moved"})," 时，文件详情对应的是源文件，同时会包含目标文件的详情："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"dest_path"}),'：被移动文件的完整路径（例如 "/hello/world.txt"）']}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"dest_file"}),'：被移动文件的文件名（例如 "world.txt"）']}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"dest_folder"}),'：被移动文件的目标文件夹路径（例如 "/hello"）']}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"可以使用模板基于文件系统事件数据触发自动化。以下自动化会在有新文件添加到该文件夹时，发送一条包含文件名和文件夹的通知："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"#Send notification for new image (including the image itself)"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  alias"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "New file alert"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event.created"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.notify"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        title"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" New image captured!"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        message"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Created {{ trigger.to_state.attributes.file }} in {{ trigger.to_state.attributes.folder }}"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          file"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ trigger.to_state.attributes.file }}"'})]})]})})})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ffolder_watcher.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"模式",text:"模式",depth:2},{id:"自动化",text:"自动化",depth:2}],title:"Folder watcher",headingTitle:"Folder watcher",frontmatter:{title:"Folder watcher",ha_release:.67,ha_domain:"folder_watcher",ha_category:["Monitoring"],ha_iot_class:"Local Polling",ha_quality_scale:"internal",ha_config_flow:!0,ha_platforms:["event"],description:"用于监控文件系统内变更的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"用于监控文件系统内变更的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);