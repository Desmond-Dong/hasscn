"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["5kp"],{LD(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l"),l=i.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",kbd:"kbd",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"media-player",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#media-player",children:"#"}),"Media player"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"媒体播放器"}),"（Media player）集成 提供 Home Assistant 中的媒体播放器实体（entity），例如电视、扬声器和接收器。其他集成会创建这些实体，例如 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/sonos/index.html",children:"Sonos"})," 或 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/cast/index.html",children:"Google Cast"}),"。您可以在仪表盘中控制媒体播放器，并在自动化中使用它们。"]}),`
`,(0,n.jsxs)(l.P,{type:"note",title:"Note",children:[(0,n.jsxs)(e.p,{children:[`
`,(0,n.jsx)(e.strong,{children:"构建块集成"})]}),(0,n.jsx)(e.p,{children:"此 media player 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。"}),(0,n.jsx)(e.p,{children:"构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 media player 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。"}),(0,n.jsx)(e.p,{children:"如果您的某个集成具有此构建块，本页面将记录 media player 构建块所提供的功能。"})]}),`
`,(0,n.jsxs)(e.h2,{id:"媒体播放器状态",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体播放器状态",children:"#"}),"媒体播放器状态"]}),`
`,(0,n.jsx)(e.p,{children:"媒体播放器可以具有以下状态。每一项都显示了您在 Home Assistant 界面中看到的标签，其后是 Home Assistant 存储的状态。如果您编写模板或在 YAML 中编辑自动化，请使用存储的状态。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"关闭"}),"（",(0,n.jsx)(e.code,{children:"off"}),"）：媒体播放器已关闭，在重新打开之前不接受任何命令。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"开启"}),"（",(0,n.jsx)(e.code,{children:"on"}),"）：媒体播放器已开启，但目前尚不清楚其状态的详细信息。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"空闲"}),"（",(0,n.jsx)(e.code,{children:"idle"}),"）：媒体播放器已开启并接受命令，但未播放任何媒体。例如，它可能显示主屏幕。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"播放中"}),"（",(0,n.jsx)(e.code,{children:"playing"}),"）：媒体播放器当前正在播放媒体。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"已暂停"}),"（",(0,n.jsx)(e.code,{children:"paused"}),"）：媒体播放器已加载媒体并处于暂停状态。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"缓冲中"}),"（",(0,n.jsx)(e.code,{children:"buffering"}),"）：媒体播放器正在准备开始播放媒体。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"不可用"}),"（",(0,n.jsx)(e.code,{children:"unavailable"}),"）：实体当前不可用。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"未知"}),"（",(0,n.jsx)(e.code,{children:"unknown"}),"）：状态尚不清楚。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"从媒体浏览器播放媒体",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从媒体浏览器播放媒体",children:"#"}),"从媒体浏览器播放媒体"]}),`
`,(0,n.jsx)(e.p,{children:"您可以在媒体浏览器中浏览您的媒体，并在媒体播放器（如扬声器或电视）上播放。要选择媒体播放器，请打开媒体浏览器右下角的播放器列表。该列表仅显示支持浏览媒体的媒体播放器。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["有关操作步骤，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/media_source/index.html#browsing-your-media",children:"浏览您的媒体"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果列表中缺少某个媒体播放器或其显示为灰色，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/media_source/index.html#troubleshooting",children:"故障排除"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"触发器列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器列表",children:"#"}),"触发器列表"]}),`
`,(0,n.jsxs)(e.p,{children:["该集成目前尚未提供任何已记录在案的触发器。请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/index.html",children:"触发器参考"}),"以查看来自其他集成的触发器。"]}),`
`,(0,n.jsxs)(e.h2,{id:"条件列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#条件列表",children:"#"}),"条件列表"]}),`
`,(0,n.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/conditions/index.html",children:"条件参考"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"动作列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"媒体播放器自动化示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体播放器自动化示例",children:"#"}),"媒体播放器自动化示例"]}),`
`,(0,n.jsx)(e.p,{children:"以下是一些在自动化中使用媒体播放器触发器和条件的示例。"}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(e.kbd,{children:"Cmd"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(e.h3,{id:"自动化电影开始时调暗房间灯光",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化电影开始时调暗房间灯光",children:"#"}),"自动化：电影开始时调暗房间灯光"]}),`
`,(0,n.jsx)(e.p,{children:"当客厅电视开始播放时，调暗灯光，让房间适合观影。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：媒体播放器开始播放
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：客厅电视"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：打开灯
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：客厅的灯"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"亮度"}),"：25%"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"电影开始时调暗房间灯光的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Dim the room when the TV starts playing"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: media_player.started_playing"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: media_player.living_room_tv"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: light.turn_on"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: light.living_room_lights"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        brightness_pct: 25"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"自动化音频仍在播放时发送就寝提醒",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化音频仍在播放时发送就寝提醒",children:"#"}),"自动化：音频仍在播放时发送就寝提醒"]}),`
`,(0,n.jsx)(e.p,{children:"在就寝时间，检查卧室扬声器是否仍在播放，如果是，则发送通知。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),"：时间：23:00"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"条件"}),`：媒体播放器正在播放
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：卧室扬声器"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：My Device（",(0,n.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"睡前播放提醒的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Remind me when audio is still playing at bedtime"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "23:00:00"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: media_player.is_playing"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: media_player.bedroom_speaker"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        message: >"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          Bedroom audio is still playing."})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"设备类别",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备类别",children:"#"}),"设备类别"]}),`
`,(0,n.jsx)(e.p,{children:"设备类别（device class）告诉 Home Assistant 实体是哪种类型的媒体播放器，例如电视或扬声器。Home Assistant 使用设备类别来选择图标。Google Home、Alexa 和 Apple Home 使用设备类别来决定显示哪种类型的设备。"}),`
`,(0,n.jsx)(e.p,{children:"提供媒体播放器的集成会设置设备类别。"}),`
`,(0,n.jsxs)(e.h3,{id:"自动化和模板中的设备类别",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化和模板中的设备类别",children:"#"}),"自动化和模板中的设备类别"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"自动化：设备类别不会改变媒体播放器在自动化中的工作方式。"}),`
`,(0,n.jsxs)(e.li,{children:["模板：设备类别是实体的 ",(0,n.jsx)(e.code,{children:"device_class"})," 属性。请使用存储的值，例如 ",(0,n.jsx)(e.code,{children:"tv"}),"。例如，您可以",(0,n.jsx)(e.a,{href:"/home-assistant/docs/templating/patterns/index.html#finding-entities-by-device-class",children:"按设备类别查找实体"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"可用设备类别列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可用设备类别列表",children:"#"}),"可用设备类别列表"]}),`
`,(0,n.jsx)(e.p,{children:"没有设备类别的媒体播放器是通用媒体播放器，默认显示 [mdi:cast]。"}),`
`,(0,n.jsx)(e.p,{children:"每一项都显示了您在 Home Assistant 界面中看到的名称，其后是 Home Assistant 存储的设备类别。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["[mdi:television] ",(0,n.jsx)(e.strong,{children:"电视"}),"（",(0,n.jsx)(e.code,{children:"tv"}),"）：电视机。"]}),`
`,(0,n.jsxs)(e.li,{children:["[mdi:speaker] ",(0,n.jsx)(e.strong,{children:"扬声器"}),"（",(0,n.jsx)(e.code,{children:"speaker"}),"）：扬声器。"]}),`
`,(0,n.jsxs)(e.li,{children:["[mdi:audio-video] ",(0,n.jsx)(e.strong,{children:"接收器"}),"（",(0,n.jsx)(e.code,{children:"receiver"}),"）：接收音频和视频输入并将其输出到扬声器和显示器的设备。"]}),`
`,(0,n.jsxs)(e.li,{children:["[mdi:projector] ",(0,n.jsx)(e.strong,{children:"投影仪"}),"（",(0,n.jsx)(e.code,{children:"projector"}),"）：投影仪。"]}),`
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(a,{...s})}):a(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fmedia_player.md"]={toc:[{id:"媒体播放器状态",text:"媒体播放器状态",depth:2},{id:"从媒体浏览器播放媒体",text:"从媒体浏览器播放媒体",depth:2},{id:"触发器列表",text:"触发器列表",depth:2},{id:"条件列表",text:"条件列表",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"媒体播放器自动化示例",text:"媒体播放器自动化示例",depth:2},{id:"自动化电影开始时调暗房间灯光",text:"自动化：电影开始时调暗房间灯光",depth:3},{id:"自动化音频仍在播放时发送就寝提醒",text:"自动化：音频仍在播放时发送就寝提醒",depth:3},{id:"设备类别",text:"设备类别",depth:2},{id:"自动化和模板中的设备类别",text:"自动化和模板中的设备类别",depth:3},{id:"可用设备类别列表",text:"可用设备类别列表",depth:3}],title:"Media player",headingTitle:"Media player",frontmatter:{title:"Media player",ha_release:.7,ha_categories:["media_entertainment"],ha_domain:"media_player",related:[{docs:"/docs/configuration/customizing-entities/"},{title:"自定义设备"},{docs:"/dashboards/"},{title:"仪表盘"},{docs:"/integrations/media_source/"},{title:"媒体源"}],ha_integration_type:"entity",ha_quality_scale:"internal",ha_codeowners:["@home-assistant/core"],description:"在 Home Assistant 中控制和自动化您的电视、扬声器和其他媒体播放器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中控制和自动化您的电视、扬声器和其他媒体播放器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:d})}}]);