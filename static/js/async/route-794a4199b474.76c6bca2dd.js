"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["vzw"],{ow(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"directv",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#directv",children:"#"}),"DirecTV"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"DirecTV"})," 集成 集成允许您控制 ",(0,r.jsx)(s.a,{href:"https://www.directv.com",rel:"noopener noreferrer",target:"_blank",children:"DirecTV"})," 接收器及其客户端设备。"]}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(s.p,{children:"为了与 Home Assistant 正确集成，您的 DirecTV 设备设置应允许“外部访问”（External Access）。"}),`
`,(0,r.jsxs)(s.p,{children:["这可以通过以下设置路径完成：",(0,r.jsx)(s.strong,{children:"Menu"}),"（菜单）> ",(0,r.jsx)(s.strong,{children:"Settings & Help"}),"（设置与帮助）> ",(0,r.jsx)(s.strong,{children:"Settings"}),"（设置）> ",(0,r.jsx)(s.strong,{children:"Whole Home"}),"（全屋）> ",(0,r.jsx)(s.strong,{children:"External Device"}),"（外部设备）："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"External Access（外部访问）：Allow（允许）"}),`
`,(0,r.jsx)(s.li,{children:"Current Program（当前节目）：Allow（允许）"}),`
`,(0,r.jsx)(s.li,{children:"Recordings（录像）：Allow（允许）"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 DirecTV hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=directv",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[`在右下角，选择
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=directv",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"DirecTV"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"遥控器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#遥控器",children:"#"}),"遥控器"]}),`
`,(0,r.jsx)(s.p,{children:"DirecTV 遥控器平台允许您向 DirecTV 接收器发送遥控器按键。当配置了 DirecTV 接收器后，它会自动设置。"}),`
`,(0,r.jsxs)(s.h3,{id:"在自动化中切换频道",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在自动化中切换频道",children:"#"}),"在自动化中切换频道"]}),`
`,(0,r.jsxs)(s.p,{children:["要切换 DirecTV 接收器上的频道，请使用",(0,r.jsx)(s.a,{href:"/home-assistant/actions/media_player.play_media/index.html",children:(0,r.jsx)(s.strong,{children:"播放指定媒体"})}),"动作，并选择 DirecTV 媒体播放器作为目标。将频道号填写为",(0,r.jsx)(s.strong,{children:"媒体内容 ID"}),"（Media content ID），并使用 ",(0,r.jsx)(s.code,{children:"channel"})," 作为",(0,r.jsx)(s.strong,{children:"媒体内容类型"}),"（Media content type）。"]}),`
`,(0,r.jsxs)(s.h3,{id:"在自动化中发送遥控命令",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在自动化中发送遥控命令",children:"#"}),"在自动化中发送遥控命令"]}),`
`,(0,r.jsxs)(s.p,{children:["要向 DirecTV 接收器发送遥控器按键命令，请使用",(0,r.jsx)(s.a,{href:"/home-assistant/actions/remote.send_command/index.html",children:(0,r.jsx)(s.strong,{children:"发送遥控命令"})}),"动作，并选择 DirecTV 遥控器作为目标。"]}),`
`,(0,r.jsx)(s.p,{children:"一个按下多个按钮的典型动作如下所示："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" remote.send_command"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"target"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" remote.directv_receiver"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  command"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"left"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"left"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"menu"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"select"})]})]})})}),`
`,(0,r.jsx)(s.p,{children:"可用的命令取决于您的 DirecTV 接收器。支持的命令包括："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"power"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"poweron"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"poweroff"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"format"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"pause"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"rew"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"replay"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"stop"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"advance"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"ffwd"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"record"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"play"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"guide"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"active"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"list"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"exit"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"back"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"menu"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"info"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"up"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"down"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"left"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"right"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"select"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"red"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"green"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"yellow"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"blue"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"chanup"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"chandown"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"prev"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"0"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"1"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"2"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"3"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"4"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"5"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"6"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"7"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"8"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"9"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"dash"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"enter"})}),`
`]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(l,{...e})}):l(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fdirectv.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"遥控器",text:"遥控器",depth:2},{id:"在自动化中切换频道",text:"在自动化中切换频道",depth:3},{id:"在自动化中发送遥控命令",text:"在自动化中发送遥控命令",depth:3}],title:"DirecTV",headingTitle:"DirecTV",frontmatter:{title:"DirecTV",ha_release:.25,ha_domain:"directv",ha_integration_type:"hub",ha_category:["TV & streaming"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_platforms:["media_player","remote"],description:"将 DirecTV 接收器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 DirecTV 接收器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:c})}}]);