"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["mr"],{acV(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function o(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"HomeKit Bridge"}),` 集成 集成可以让您的 Home Assistant 实体（entity）在 Apple HomeKit 中可用，
从而可以通过 Apple 的“家庭”应用和 Siri 进行控制；即使这些设备本身并不原生支持 HomeKit。`]}),`
`,(0,i.jsxs)(s.p,{children:["请务必先阅读下面列出的",(0,i.jsx)(s.a,{href:"#considerations",children:"注意事项"}),`，以免日后遇到麻烦。不过，如果您确实遇到了问题，请查看
`,(0,i.jsx)(s.a,{href:"#troubleshooting",children:"故障排除"}),"部分。"]}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(s.p,{children:[`
如果您想通过 Home Assistant 控制仅支持 HomeKit 的设备，
请查看 `,(0,i.jsx)(s.a,{href:"/home-assistant/integrations/homekit_controller/index.html",children:"HomeKit Device"}),` 集成，
它可以将支持 HomeKit 的设备接入 Home Assistant。`]})}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 HomeKit Bridge integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=homekit",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=homekit",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"HomeKit Bridge"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"手动配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#手动配置",children:"#"}),"手动配置"]}),`
`,(0,i.jsxs)(s.p,{children:[`如果您想对实体发布到 HomeKit 的方式进行特定更改、覆盖 HomeKit 集成用于与您的网络通信的 IP 地址，或更改
HomeKit 用于向网络通告自身的 IP 地址，则需要通过 `,(0,i.jsx)(s.code,{children:"configuration.yaml"}),` 文件中的一个条目来配置
HomeKit 集成。`]}),`
`,(0,i.jsx)(s.p,{children:"以下是其外观示例："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry configuring HomeKit"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"homekit"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"filter"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      include_domains"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"alarm_control_panel"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"light"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"media_player"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      include_entity_globs"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"binary_sensor.*_occupancy"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      include_entities"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"binary_sensor.living_room_motion"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"valve.front_lawn"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_config"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      alarm_control_panel.home"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        code"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1234"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      binary_sensor.living_room_motion"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        linked_battery_sensor"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.living_room_motion_battery"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        low_battery_threshold"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 31"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      fan.air_purifier"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" air_purifier"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        linked_filter_life_level_sensor"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.air_purifier_filter_life_level"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      light.kitchen_table"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        name"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Kitchen Table Light"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      lock.front_door"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        code"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1234"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      media_player.living_room"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        feature_list"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"feature"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" on_off"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"feature"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" play_pause"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"feature"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" play_stop"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"feature"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" toggle_mute"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      switch.bedroom_outlet"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" outlet"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      valve.front_lawn"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sprinkler"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      camera.back_porch"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        support_audio"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      sensor.some_co_sensor"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        co_threshold"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1000"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      sensor.some_co2_sensor"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        co2_threshold"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1000"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" HASS Bridge 2"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    port"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 21065"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    filter"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      include_domains"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"light"})]})]})})}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"homekit"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" HomeKit 配置。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" map"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  keys"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    port"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" HomeKit 扩展的端口。如果您要添加多个实例，它们的 port 值必须不同。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" integer"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 21063"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    name"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 在同一本地网络上使用该集成的每个 Home Assistant 实例都必须唯一。长度在 `3` 到 `25` 个字符之间。允许使用字母数字和空格。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '`Home Assistant Bridge`'"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    ip_address"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 本地网络 IP 地址。仅当 Home Assistant 的默认值不起作用时才需要。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    mode"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" HomeKit 可以通过桥接（bridge）公开实体，也可以将单个实体作为配件（accessory）公开，电视媒体播放器需要后者。（[配件模式](#accessory-mode)）"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '`bridge`'"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    advertise_ip"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 如果您需要覆盖用于 mDNS 通告的 IP 地址。（例如，在 Docker 中使用网络隔离，并配合处于反射器模式的 `avahi-daemon` 等 mDNS 转发器）"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    filter"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 用于筛选要包含在 HomeKit 中或从 HomeKit 中排除的实体。（[配置筛选器](#configure-filter)）"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" map"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      keys"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        include_domains"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要包含的域（domain）。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        include_entity_globs"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 包含所有匹配所列模式的实体（例如，`binary_sensor.*_motion`）。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        include_entities"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要包含的实体。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        exclude_domains"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要排除的域。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        exclude_entity_globs"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 排除所有匹配所列模式的实体（例如，`sensor.*_motion`）。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        exclude_entities"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要排除的实体。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_config"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 针对特定实体的配置。所有下级键都是相应域的实体 ID（entity id），例如 `alarm_control_panel.alarm`。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" map"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      keys"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"        '`ENTITY_ID`'"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 针对特定实体的附加选项。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" map"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          keys"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            name"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 实体在 HomeKit 中显示的名称。HomeKit 会在首次运行时缓存该名称，因此必须[重置](#resetting-accessories)配件才能使任何更改生效。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            linked_battery_sensor"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 用作配件电池的 `sensor` 实体的 `entity_id`。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            linked_doorbell_sensor"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 用作 `lock` 或 `camera` 配件门铃传感器以启用门铃通知的 `binary_sensor` 或 `event` 实体的 `entity_id`。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            linked_filter_change_indication_binary_sensor"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 用作空气净化器配件滤网需要更换指示器的 `binary_sensor` 实体的 `entity_id`。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            linked_filter_life_level_sensor"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 用作空气净化器配件滤网寿命水平的 `sensor` 实体的 `entity_id`。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            linked_humidity_sensor"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 用作加湿器/除湿器配件湿度传感器的 `sensor` 实体的 `entity_id`。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            linked_pm25_sensor"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 用作空气净化器配件 PM2.5 传感器的 `sensor` 实体的 `entity_id`。设置后，`fan` 配件的 `type` 将默认为 `air_purifier`。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            linked_motion_sensor"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 用作摄像头配件运动传感器以启用运动通知的 `binary_sensor` 或 `event` 实体的 `entity_id`。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            linked_obstruction_sensor"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 用作车库门（cover）配件障碍物传感器以启用障碍物状态跟踪的 `binary_sensor` 实体的 `entity_id`。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            linked_temperature_sensor"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 用作空气净化器配件温度传感器的 `sensor` 实体的 `entity_id`。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            linked_valve_duration"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 用作阀门开关（开关类型为 `faucet`、`shower`、`sprinkler` 或 `valve`）或阀门配件默认运行时长的 `input_number` 或 `number` 实体的 `entity_id`。为 `linked_valve_duration` 配置的实体的状态、最小值、最大值和步长必须以秒为单位。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            linked_valve_end_time"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 用于计算阀门开关（开关类型为 `faucet`、`shower`、`sprinkler` 或 `valve`）或阀门配件剩余时间的 `sensor`（时间戳）实体的 `entity_id`。结束时间必须由 Home Assistant 维护。HomeKit 不会更新此传感器的状态。最大值根据为 `linked_valve_duration` 配置的实体设置，或使用默认值 48 小时。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            low_battery_threshold"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 配件开始报告低电量之前的最低电池电量。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" integer"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 20"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            code"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 用于`布防/撤防`警报器或`上锁/解锁`门锁的代码。仅适用于 `alarm_control_panel` 或 `lock` 实体。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '`<No code>`'"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            feature_list"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 仅适用于 `media_player` 实体。要为给定实体添加的功能字典列表。类似于平台模式。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              keys"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"                feature"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"                  description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要添加到实体表示中的功能名称。有效功能包括 `on_off`、`play_pause`、`play_stop` 和 `toggle_mute`。media_player 实体必须支持该功能才有效。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"                  required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"                  type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 仅适用于 `switch`、`fan`、`climate` 和 `valve` 实体。要在 HomeKit 中创建的配件类型。`switch` 实体的有效类型为 `faucet`、`outlet`、`shower`、`sprinkler`、`switch` 和 `valve`。`fan` 实体的有效类型为 `fan` 和 `air_purifier`。`climate` 实体的有效类型为 `heater_cooler` 和 `thermostat`。`valve` 实体的有效类型为 `faucet`、`shower`、`sprinkler` 和 `valve`。对于 `climate` 实体，如果保持未设置，则会自动选择类型。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "`switch` for `switch` entities, `fan` for `fan` entities, chosen automatically for `climate` entities, and `valve` for `valve` entities"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            stream_count"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 仅适用于 `camera` 实体。摄像头可以支持的并发流数量。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" integer"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 3"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            stream_address"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 仅适用于 `camera` 实体。向 RTP 客户端推流时使用的源 IP 地址。如果您的 Home Assistant 主机有多个网络接口，可能需要选择特定的 IP。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" local IP from Home Assistant"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            stream_source"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 仅适用于 `camera` 实体。用作流源的 URL、文件或其他有效的 FFmpeg 输入字符串，而不是默认的摄像头源。对于不原生支持流媒体（MJPEG）的摄像头实体，此项为必填。如果在流源中未找到 `-i`，则会将其前置以构建 FFmpeg 输入。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" stream source from camera entity"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            support_audio"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 仅适用于 `camera` 实体。摄像头是否支持音频。除非此标志设置为 `True`，否则音频将被禁用。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" boolean"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '`False`'"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            max_width"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 仅适用于 `camera` 实体。摄像头支持的最大宽度。用于生成通告的视频分辨率。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" integer"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1920"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            max_height"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 仅适用于 `camera` 实体。摄像头支持的最大高度。用于生成通告的视频分辨率。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" integer"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1080"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            max_fps"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 仅适用于 `camera` 实体。摄像头支持的最大 FPS（每秒帧数）。用于生成通告的视频分辨率。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" integer"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 30"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            audio_map"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 仅适用于 `camera` 实体。用于纯音频流的 FFmpeg [流选择映射](https://ffmpeg.org/ffmpeg.html#Stream-selection)。默认选择输入流中的第一个音频流。如果您的输入流有多个音频流，则可能需要调整此项。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '`0:a:0`'"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            video_map"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 仅适用于 `camera` 实体。用于纯视频流的 FFmpeg [流选择映射](https://ffmpeg.org/ffmpeg.html#Stream-selection)。默认选择输入流中的第一个视频流。如果您的输入流有多个视频流，则可能需要调整此项。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '`0:v:0`'"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            audio_packet_size"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 仅适用于 `camera` 实体。用于向 HomeKit 客户端推流音频的 RTP 数据包大小。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" integer"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 188"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            video_packet_size"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 仅适用于 `camera` 实体。用于向 HomeKit 客户端推流视频的 RTP 数据包大小。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" integer"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1316"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            video_codec"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 仅适用于 `camera` 实体。用于转码的 FFmpeg 视频编解码器。当视频源已经使用 `H264`（MPEG4）编码时，`copy` 选项可以降低 CPU 负载。`h264_v4l2m2m` 可在支持的硬件上使用，例如 Raspberry Pi，以将编码卸载到硬件。`h264_omx` 选项仅适用于自定义 FFmpeg 构建，并可在 Raspberry Pi 上启用 GPU 硬件加速。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" libx264"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              available options"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" copy, libx264, h264_v4l2m2m, h264_omx, h264_qsv"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            video_profile_names"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' 仅适用于 `camera` 实体。用于转码的 FFmpeg 视频配置文件名称，仅在 `video_codec` 不是 `copy` 时相关。某些编码器（例如 Raspberry Pi 的 `h264_v4l2m2m`）不使用标准的 `["baseline", "main", "high"]` 配置文件名称，而是期望 `["0", "2", "4"]`。如有需要，可使用此选项覆盖默认名称。'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"baseline"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "main"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "high"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            audio_codec"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 仅适用于 `camera` 实体。用于转码的 FFmpeg 音频编解码器。当音频源已经使用 `libopus` 编码时，`copy` 选项可以降低 CPU 负载。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" libopus"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              available options"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" copy, libopus"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            co_threshold"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 仅适用于 `device_class` 为 `carbon_monoxide` 的 `sensor` 实体。用作 HomeKit 向用户发出警告/通知的阈值。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" integer"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 25"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            co2_threshold"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 仅适用于 `device_class` 为 `carbon_dioxide` 或 `entity_id` 中包含 `co2` 的 `sensor` 实体。用作 HomeKit 向用户发出警告/通知的阈值。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" integer"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1000"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    devices"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 为所有匹配的设备 ID 包含设备触发器。建议改为在 UI 中通过选项进行配置。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]})]})})}),`
`,(0,i.jsxs)(s.h2,{id:"设置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置",children:"#"}),"设置"]}),`
`,(0,i.jsx)(s.p,{children:"要在 Home Assistant 中启用 HomeKit Bridge 集成，请在您的配置文件中添加以下内容："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example for HomeKit setup"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"homekit"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]})]})})}),`
`,(0,i.jsxs)(s.p,{children:["Home Assistant 启动后，实体（entity）（取决于过滤器）如果",(0,i.jsx)(s.a,{href:"#supported-integrations",children:"受支持"}),"，就会暴露给 HomeKit。要添加它们："]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["打开 Home Assistant 前端。如以下示例所示，将显示一个新卡片，其中包含配对二维码和 ",(0,i.jsx)(s.code,{children:"pin code"}),"。注意：如果未显示 PIN 码，请检查 Home Assistant 界面左下角的“通知”（铃铛图标）。"]}),`
`,(0,i.jsxs)(s.li,{children:["打开 Apple 的 ",(0,i.jsx)(s.code,{children:"Home"})," 应用。"]}),`
`,(0,i.jsxs)(s.li,{children:["点击 ",(0,i.jsx)(s.code,{children:"Add Accessory"}),"，然后扫描二维码，或选择 ",(0,i.jsx)(s.code,{children:"Don't Have a Code or Can't Scan?"})," 并选择 ",(0,i.jsx)(s.code,{children:"Home Assistant Bridge"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["点击 ",(0,i.jsx)(s.code,{children:"Add Anyway"}),"，确认您正在添加一个 ",(0,i.jsx)(s.code,{children:"Uncertified Accessory"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["输入 ",(0,i.jsx)(s.code,{children:"PIN"})," 码（如果已扫描二维码，则跳过此步骤）。"]}),`
`,(0,i.jsxs)(s.li,{children:["按照设置流程点击 ",(0,i.jsx)(s.code,{children:"Next"}),"，最后点击右上角的 ",(0,i.jsx)(s.code,{children:"Done"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["现在 ",(0,i.jsx)(s.code,{children:"Home Assistant Bridge"})," 和配件应已列在 ",(0,i.jsx)(s.code,{children:"Home"})," 应用中。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"设置完成后，您应该能够通过 Apple 的 Home 和 Siri 控制 Home Assistant 的集成。"}),`
`,(0,i.jsxs)(s.p,{className:"img",children:[`
  `,(0,i.jsx)(s.img,{src:"/home-assistant/images/screenshots/homekit_pairing_example.png"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"迁移-home-assistant-安装",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#迁移-home-assistant-安装",children:"#"}),"迁移 Home Assistant 安装"]}),`
`,(0,i.jsxs)(s.p,{children:["如果您在迁移到新的 Home Assistant 设备或安装时希望保留 HomeKit 配对，除了复制配置文件外，还需要复制配置目录中的 ",(0,i.jsx)(s.code,{children:".storage/homekit.*"})," 文件。请注意，根据您的操作系统，该文件夹通常默认是隐藏的。"]}),`
`,(0,i.jsx)(s.p,{children:"在复制之前，请确保先完全停止旧的和新的 Home Assistant 实例，否则将无法正常工作。"}),`
`,(0,i.jsxs)(s.h2,{id:"注意事项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#注意事项",children:"#"}),"注意事项"]}),`
`,(0,i.jsxs)(s.h3,{id:"配件-id",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配件-id",children:"#"}),"配件 ID"]}),`
`,(0,i.jsxs)(s.p,{children:["目前，此集成使用 ",(0,i.jsx)(s.code,{children:"entity_id"})," 为 ",(0,i.jsx)(s.code,{children:"HomeKit"})," 生成唯一的 ",(0,i.jsx)(s.code,{children:"accessory id (aid)"}),"。",(0,i.jsx)(s.code,{children:"aid"})," 用于标识设备并保存为其所做的所有配置。但是，这意味着如果您决定更改一个没有 ",(0,i.jsx)(s.code,{children:"unique_id"})," 的 ",(0,i.jsx)(s.code,{children:"entity_id"}),"，则在 ",(0,i.jsx)(s.code,{children:"Home"})," 应用中为此配件所做的所有配置都将丢失。"]}),`
`,(0,i.jsxs)(s.h3,{id:"设备数量限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备数量限制",children:"#"}),"设备数量限制"]}),`
`,(0,i.jsxs)(s.p,{children:["HomeKit Accessory Protocol 规范仅允许每个桥接最多 150 个唯一配件（",(0,i.jsx)(s.code,{children:"aid"}),"）。在配置过滤器时请注意这一点。如果您计划超过 150 个设备的限制，可以创建多个桥接。如果您需要通过 ",(0,i.jsx)(s.code,{children:"entity_config"})," 为某些实体进行特定配置，请确保将它们添加到通过 ",(0,i.jsx)(s.code,{children:"YAML"})," 配置的桥接中。"]}),`
`,(0,i.jsxs)(s.h3,{id:"多个-homekit-实例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#多个-homekit-实例",children:"#"}),"多个 HomeKit 实例"]}),`
`,(0,i.jsxs)(s.p,{children:["如果您通过 UI 创建 HomeKit 集成（例如，",(0,i.jsx)(s.strong,{children:"设置"})," > ",(0,i.jsx)(s.strong,{children:"设备与服务"}),"），则必须",(0,i.jsx)(s.strong,{children:"仅"}),"通过 UI 进行配置。虽然 UI 目前提供的配置选项有限，但任何尝试通过 ",(0,i.jsx)(s.code,{children:"configuration.yaml"})," 文件配置在 UI 中创建的 HomeKit 实例，都会导致在另一个端口上运行另一个 HomeKit 实例。"]}),`
`,(0,i.jsx)(s.p,{children:"建议仅在 UI 中编辑在 UI 中创建的 HomeKit 实例，同样，仅在 YAML 中编辑在 YAML 中创建的 HomeKit 实例。"}),`
`,(0,i.jsxs)(s.h3,{id:"恒温配件类型",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#恒温配件类型",children:"#"}),"恒温配件类型"]}),`
`,(0,i.jsx)(s.p,{children:"气候（climate）实体以两种配件类型之一暴露给 HomeKit。提供两种或更多风速或可关闭摆动模式的空调和热泵会被列为 Heater Cooler（暖风冷风）配件类型。这将模式、目标温度、制热和制冷阈值、风速和摆动放在一个磁贴上，与设备的工作方式相匹配。其他所有设备（例如中央恒温器）则作为 Thermostat（恒温器）配件暴露。控制目标湿度的气候实体始终保持为 Thermostat，因为 Heater Cooler 配件无法控制湿度。"}),`
`,(0,i.jsx)(s.p,{children:"此选择是在实体首次添加到 HomeKit 时自动做出的。在此功能引入之前已暴露的实体会保留其 Thermostat 配件，您可以随时将它们切换为 Heater Cooler 配件。"}),`
`,(0,i.jsxs)(s.p,{children:["您也可以随时自行选择配件类型。对于在 UI 中创建的桥接，请前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，在 HomeKit 桥接上选择 ",(0,i.jsx)(s.strong,{children:"Configure"}),"，并在 climate 步骤中为每个气候实体选择 ",(0,i.jsx)(s.strong,{children:"Thermostat"})," 或 ",(0,i.jsx)(s.strong,{children:"Heater Cooler"}),"。对于在 YAML 中设置的桥接，请在 ",(0,i.jsx)(s.code,{children:"entity_config"})," 中将实体的 ",(0,i.jsx)(s.code,{children:"type"})," 设置为 ",(0,i.jsx)(s.code,{children:"heater_cooler"})," 或 ",(0,i.jsx)(s.code,{children:"thermostat"}),"："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"homekit"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_config"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    climate.living_room"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" heater_cooler"})]})]})})}),`
`,(0,i.jsx)(s.p,{children:"配件会保留其标识符（由实体 ID 派生），因此在配件类型更改时，其房间分配和名称都会保留。任何引用旧控件的 Home 应用场景或自动化可能需要针对新磁贴重新创建。"}),`
`,(0,i.jsxs)(s.h3,{id:"配件模式",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配件模式",children:"#"}),"配件模式"]}),`
`,(0,i.jsxs)(s.p,{children:["在将摄像头、基于活动的遥控器（支持活动的 ",(0,i.jsx)(s.code,{children:"remote"}),"）、锁或电视媒体播放器（设备类为 ",(0,i.jsx)(s.code,{children:"tv"})," 或 ",(0,i.jsx)(s.code,{children:"receiver"})," 的 ",(0,i.jsx)(s.code,{children:"media_player"}),"）暴露给 HomeKit 时，必须将 ",(0,i.jsx)(s.code,{children:"mode"})," 设置为 ",(0,i.jsx)(s.code,{children:"accessory"}),"，并且应设置相关的 ",(0,i.jsx)(s.code,{children:"include"})," 过滤器以仅包含单个实体。"]}),`
`,(0,i.jsx)(s.p,{children:"要在 UI 中快速添加所有配件模式实体："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["通过 UI 创建一个新桥接（例如，",(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=homekit",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})}),"）。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.code,{children:"media_player"}),"、",(0,i.jsx)(s.code,{children:"remote"}),"、",(0,i.jsx)(s.code,{children:"lock"})," 和 ",(0,i.jsx)(s.code,{children:"camera"})," 域。"]}),`
`,(0,i.jsx)(s.li,{children:"正常完成流程。"}),`
`,(0,i.jsx)(s.li,{children:"将为每个尚未拥有条目的、必须以配件模式运行的实体创建额外的 HomeKit 条目。"}),`
`,(0,i.jsx)(s.li,{children:"如果您已经为非配件模式实体创建了另一个 HomeKit 桥接，则可以安全地移除新桥接。"}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"#setup",children:"配对每个桥接或配件"}),"。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"要以配件模式添加单个实体："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["通过 UI 创建一个新桥接（例如，",(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=homekit",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})}),"）"]}),`
`,(0,i.jsx)(s.li,{children:"在配对桥接之前，访问该桥接的选项。"}),`
`,(0,i.jsxs)(s.li,{children:["将模式更改为 ",(0,i.jsx)(s.code,{children:"accessory"})]}),`
`,(0,i.jsx)(s.li,{children:"选择实体。"}),`
`,(0,i.jsx)(s.li,{children:"完成选项流程"}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"#setup",children:"配对该配件"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"homekit-secure-video",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#homekit-secure-video",children:"#"}),"HomeKit Secure Video"]}),`
`,(0,i.jsx)(s.p,{children:"摄像头可以在检测到移动时录制到 HomeKit Secure Video。这需要："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"一个家庭中枢（home hub）和 iCloud+ 计划。"}),`
`,(0,i.jsxs)(s.li,{children:["摄像头处于",(0,i.jsx)(s.a,{href:"#accessory-mode",children:"配件模式"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["摄像头的一个移动传感器。当它属于同一设备时，或通过 ",(0,i.jsx)(s.code,{children:"linked_motion_sensor"})," 时，会自动关联。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["要开启此功能，请前往 ",(0,i.jsx)(s.strong,{children:"设置"})," > ",(0,i.jsx)(s.strong,{children:"设备与服务"}),"，在摄像头的 HomeKit 条目上选择 ",(0,i.jsx)(s.strong,{children:"Configure"}),"，并将 ",(0,i.jsx)(s.strong,{children:"Camera mode"})," 设置为 ",(0,i.jsx)(s.strong,{children:"HomeKit Secure Video (H.264 recording)"}),"。然后在 Home 应用中为摄像头开启录制。"]}),`
`,(0,i.jsxs)(s.p,{children:["每次录制都会运行 FFmpeg，将视频编码为家庭中枢选择的格式。这需要性能较好的 CPU。如果摄像头设置为原生 H.264（",(0,i.jsx)(s.code,{children:"video_codec: copy"}),"），则流会按原样录制。此时摄像头必须发送关键帧间隔为 4 秒或更短的 H.264。每次录制都会打开自己的摄像头连接。没有预缓冲时，录制的第一部分会等待摄像头的下一个关键帧。使用转码时，这可能超过家庭中枢的等待时间，因此请尽可能使用原生 H.264。"]}),`
`,(0,i.jsx)(s.p,{children:"没有预缓冲，因此移动事件的前几秒不会出现在录制中。在 Home 应用中关闭摄像头也会停止实时视频和快照。"}),`
`,(0,i.jsxs)(s.p,{children:["录制内容通过随机 TCP 端口发送到家庭中枢，该端口在每次启动时都会更改。Docker 端口映射无法转发它，因此请使用主机网络。另请参阅",(0,i.jsx)(s.a,{href:"#firewall",children:"防火墙"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置过滤器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置过滤器",children:"#"}),"配置过滤器"]}),`
`,(0,i.jsxs)(s.p,{children:["默认情况下，除",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#hidden-entities",children:"隐藏实体"}),"和分类实体（config、diagnostic 和 system 实体）之外的所有实体都会被包含。要限制哪些实体暴露给 ",(0,i.jsx)(s.code,{children:"HomeKit"}),"，您可以使用 ",(0,i.jsx)(s.code,{children:"filter"})," 参数。请记住，只有",(0,i.jsx)(s.a,{href:"#supported-integrations",children:"受支持的集成"}),"才能被添加。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example filter to include specified domains and exclude specified entities"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"homekit"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  filter"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    include_domains"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"alarm_control_panel"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"light"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    include_entity_globs"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"binary_sensor.*_occupancy"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    exclude_entities"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"light.kitchen_light"})]})]})})}),`
`,(0,i.jsx)(s.p,{children:"过滤器按以下方式应用："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`无过滤器
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"包含所有实体"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`仅包含
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"实体列在 entities include 中：包含"}),`
`,(0,i.jsx)(s.li,{children:"否则，实体匹配 domain include：包含"}),`
`,(0,i.jsx)(s.li,{children:"否则，实体匹配 glob include：包含"}),`
`,(0,i.jsx)(s.li,{children:"否则：排除"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`仅排除
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"实体列在 exclude 中：排除"}),`
`,(0,i.jsx)(s.li,{children:"否则，实体匹配 domain exclude：排除"}),`
`,(0,i.jsx)(s.li,{children:"否则，实体匹配 glob exclude：排除"}),`
`,(0,i.jsx)(s.li,{children:"否则：包含"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`domain 和/或 glob 包含（可能也有排除）
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"实体列在 entities include 中：包含"}),`
`,(0,i.jsx)(s.li,{children:"否则，实体列在 entities exclude 中：排除"}),`
`,(0,i.jsx)(s.li,{children:"否则，实体匹配 glob include：包含"}),`
`,(0,i.jsx)(s.li,{children:"否则，实体匹配 glob exclude：排除"}),`
`,(0,i.jsx)(s.li,{children:"否则，实体匹配 domain include：包含"}),`
`,(0,i.jsx)(s.li,{children:"否则：排除"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`domain 和/或 glob 排除（无 domain 和/或 glob 包含）
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"实体列在 entities include 中：包含"}),`
`,(0,i.jsx)(s.li,{children:"否则，实体列在 exclude 中：排除"}),`
`,(0,i.jsx)(s.li,{children:"否则，实体匹配 glob exclude：排除"}),`
`,(0,i.jsx)(s.li,{children:"否则，实体匹配 domain exclude：排除"}),`
`,(0,i.jsx)(s.li,{children:"否则：包含"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`无 domain 和/或 glob 包含或排除
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"实体列在 entities include 中：包含"}),`
`,(0,i.jsx)(s.li,{children:"否则：排除"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"实体 glob 中可以使用以下字符："}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"*"}),` - 星号代表零个、一个或多个字符
`,(0,i.jsx)(s.code,{children:"?"})," - 问号代表零个或一个字符"]}),`
`,(0,i.jsxs)(s.p,{children:["隐藏实体和分类实体（config、diagnostic 和 system 实体）不会被包含，除非它们被 ",(0,i.jsx)(s.code,{children:"include_entity_globs"})," 或 ",(0,i.jsx)(s.code,{children:"include_entities"})," 显式匹配，或在包含模式下在 UI 中被选中。"]}),`
`,(0,i.jsxs)(s.h2,{id:"docker-网络隔离",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#docker-网络隔离",children:"#"}),"Docker 网络隔离"]}),`
`,(0,i.jsxs)(s.p,{children:["即使在启用了网络隔离的临时 Docker 容器中（例如，不使用主机网络），也可以使用 ",(0,i.jsx)(s.code,{children:"advertise_ip"})," 选项来运行此集成。"]}),`
`,(0,i.jsxs)(s.p,{children:["您可能需要在 Home Assistant 的",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/network.html",children:"网络配置"}),"中设置其使用的默认网络接口。"]}),`
`,(0,i.jsxs)(s.p,{children:["要使用 ",(0,i.jsx)(s.code,{children:"advertise_ip"}),"，请将该选项添加到您的 ",(0,i.jsx)(s.code,{children:"homekit"})," 配置中："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"homekit"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  advertise_ip"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "STATIC_IP_OF_YOUR_DOCKER_HOST"'})]})]})})}),`
`,(0,i.jsxs)(s.p,{children:["重启您的 Home Assistant 实例。此功能需要在 Docker 主机上运行 mDNS 转发器，例如以反射器模式运行的 ",(0,i.jsx)(s.code,{children:"avahi-daemon"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"防火墙",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#防火墙",children:"#"}),"防火墙"]}),`
`,(0,i.jsx)(s.p,{children:"如果您的 Home Assistant 系统上配置了防火墙，请确保打开以下端口："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"UDP：5353"}),`
`,(0,i.jsxs)(s.li,{children:["TCP：21063（或集成设置中配置/使用的 ",(0,i.jsx)(s.code,{children:"port"}),"）。"]}),`
`,(0,i.jsxs)(s.li,{children:["TCP：启用 ",(0,i.jsx)(s.a,{href:"#homekit-secure-video",children:"HomeKit Secure Video"})," 时每个摄像头一个随机端口。它在每次启动时都会更改，因此请允许来自家庭中枢的所有 TCP 端口。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"受支持的集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#受支持的集成",children:"#"}),"受支持的集成"]}),`
`,(0,i.jsx)(s.p,{children:"目前支持以下集成："}),`
































































































































































`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"集成"}),(0,i.jsx)(s.th,{children:"类型名称"}),(0,i.jsx)(s.th,{children:"描述"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"alarm_control_panel"}),(0,i.jsx)(s.td,{children:"SecuritySystem"}),(0,i.jsx)(s.td,{children:"所有安防系统。"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"automation / button / input_boolean / input_button / lawn_mower / remote / scene / script / vacuum"}),(0,i.jsx)(s.td,{children:"Switch"}),(0,i.jsx)(s.td,{children:"全部表示为开关。"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"input_select / select"}),(0,i.jsx)(s.td,{children:"Switch"}),(0,i.jsx)(s.td,{children:"表示为一个电源插排，每个选项对应一个按钮。"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"binary_sensor"}),(0,i.jsx)(s.td,{children:"Sensor"}),(0,i.jsxs)(s.td,{children:["支持 ",(0,i.jsx)(s.code,{children:"co2"}),"、",(0,i.jsx)(s.code,{children:"door"}),"、",(0,i.jsx)(s.code,{children:"garage_door"}),"、",(0,i.jsx)(s.code,{children:"gas"}),"、",(0,i.jsx)(s.code,{children:"moisture"}),"、",(0,i.jsx)(s.code,{children:"motion"}),"、",(0,i.jsx)(s.code,{children:"occupancy"}),"、",(0,i.jsx)(s.code,{children:"opening"}),"、",(0,i.jsx)(s.code,{children:"smoke"})," 和 ",(0,i.jsx)(s.code,{children:"window"})," 设备类。其他情况默认使用 ",(0,i.jsx)(s.code,{children:"occupancy"})," 设备类。"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"camera"}),(0,i.jsx)(s.td,{children:"Camera"}),(0,i.jsxs)(s.td,{children:["所有摄像头设备。配件模式下的摄像头可以录制到 ",(0,i.jsx)(s.a,{href:"#homekit-secure-video",children:"HomeKit Secure Video"}),"。"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"climate"}),(0,i.jsx)(s.td,{children:"Thermostat"}),(0,i.jsx)(s.td,{children:"所有气候设备。"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"cover"}),(0,i.jsx)(s.td,{children:"GarageDoorOpener"}),(0,i.jsxs)(s.td,{children:["所有支持 ",(0,i.jsx)(s.code,{children:"open"})," 和 ",(0,i.jsx)(s.code,{children:"close"})," 且 ",(0,i.jsx)(s.code,{children:"device_class"})," 为 ",(0,i.jsx)(s.code,{children:"garage"})," 或 ",(0,i.jsx)(s.code,{children:"gate"})," 的卷帘（cover）。"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"cover"}),(0,i.jsx)(s.td,{children:"WindowCovering"}),(0,i.jsxs)(s.td,{children:["所有支持 ",(0,i.jsx)(s.code,{children:"set_cover_position"})," 的卷帘。"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"cover"}),(0,i.jsx)(s.td,{children:"Door"}),(0,i.jsxs)(s.td,{children:["所有支持 ",(0,i.jsx)(s.code,{children:"set_cover_position"})," 且 ",(0,i.jsx)(s.code,{children:"device_class"})," 为 ",(0,i.jsx)(s.code,{children:"door"})," 的卷帘。"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"cover"}),(0,i.jsx)(s.td,{children:"WindowCovering"}),(0,i.jsxs)(s.td,{children:["所有通过值映射支持 ",(0,i.jsx)(s.code,{children:"open_cover"})," 和 ",(0,i.jsx)(s.code,{children:"close_cover"})," 的卷帘。（",(0,i.jsx)(s.code,{children:"open"})," -> ",(0,i.jsx)(s.code,{children:">=50"}),"；",(0,i.jsx)(s.code,{children:"close"})," -> ",(0,i.jsx)(s.code,{children:"<50"}),"）"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"cover"}),(0,i.jsx)(s.td,{children:"WindowCovering"}),(0,i.jsxs)(s.td,{children:["所有通过值映射支持 ",(0,i.jsx)(s.code,{children:"open_cover"}),"、",(0,i.jsx)(s.code,{children:"stop_cover"})," 和 ",(0,i.jsx)(s.code,{children:"close_cover"})," 的卷帘。（",(0,i.jsx)(s.code,{children:"open"})," -> ",(0,i.jsx)(s.code,{children:">70"}),"；",(0,i.jsx)(s.code,{children:"close"})," -> ",(0,i.jsx)(s.code,{children:"<30"}),"；",(0,i.jsx)(s.code,{children:"stop"})," -> 介于两者之间的任何值）"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"device_tracker / person"}),(0,i.jsx)(s.td,{children:"Sensor"}),(0,i.jsxs)(s.td,{children:["支持 ",(0,i.jsx)(s.code,{children:"occupancy"})," 设备类。"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"fan"}),(0,i.jsx)(s.td,{children:"Fan / AirPurifier"}),(0,i.jsxs)(s.td,{children:["支持 ",(0,i.jsx)(s.code,{children:"on / off"}),"、",(0,i.jsx)(s.code,{children:"direction"})," 和 ",(0,i.jsx)(s.code,{children:"oscillating"}),"。默认表示为风扇，但可以通过 ",(0,i.jsx)(s.code,{children:"entity_config"})," 中的 ",(0,i.jsx)(s.code,{children:"type"})," 更改。当存在关联的 PM2.5 传感器时，默认为空气净化器。"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"fan"}),(0,i.jsx)(s.td,{children:"Fan / AirPurifier"}),(0,i.jsxs)(s.td,{children:["所有通过值映射支持 ",(0,i.jsx)(s.code,{children:"speed"})," 和 ",(0,i.jsx)(s.code,{children:"speed_list"})," 的风扇：假定 ",(0,i.jsx)(s.code,{children:"speed_list"})," 包含按升序排列的值。HomeKit 的数值范围映射到 ",(0,i.jsx)(s.code,{children:"speed_list"})," 中相应的条目。",(0,i.jsx)(s.code,{children:"speed_list"})," 的第一个条目应等同于 ",(0,i.jsx)(s.code,{children:"off"}),"，以匹配 HomeKit 的风扇速度概念。（示例：",(0,i.jsx)(s.code,{children:"speed_list"})," = [",(0,i.jsx)(s.code,{children:"off"}),", ",(0,i.jsx)(s.code,{children:"low"}),", ",(0,i.jsx)(s.code,{children:"high"}),"]；",(0,i.jsx)(s.code,{children:"off"})," -> ",(0,i.jsx)(s.code,{children:"<= 33"}),"；",(0,i.jsx)(s.code,{children:"low"})," -> 介于 ",(0,i.jsx)(s.code,{children:"33"})," 和 ",(0,i.jsx)(s.code,{children:"66"})," 之间；",(0,i.jsx)(s.code,{children:"high"})," -> ",(0,i.jsx)(s.code,{children:"> 66"}),"）。对于表示为空气净化器的风扇同样适用（见上文）。"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"humidifier"}),(0,i.jsx)(s.td,{children:"HumidifierDehumidifier"}),(0,i.jsx)(s.td,{children:"加湿器和除湿器设备。"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"light"}),(0,i.jsx)(s.td,{children:"Light"}),(0,i.jsxs)(s.td,{children:["支持 ",(0,i.jsx)(s.code,{children:"on / off"}),"、",(0,i.jsx)(s.code,{children:"brightness"})," 和 ",(0,i.jsx)(s.code,{children:"rgb_color"}),"。"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"lock"}),(0,i.jsx)(s.td,{children:"DoorLock"}),(0,i.jsxs)(s.td,{children:["支持 ",(0,i.jsx)(s.code,{children:"lock / unlock"}),"。门铃事件/传感器可以通过 ",(0,i.jsx)(s.code,{children:"linked_doorbell_sensor"})," 关联。"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"media_player"}),(0,i.jsx)(s.td,{children:"MediaPlayer"}),(0,i.jsxs)(s.td,{children:["表示为一系列开关，根据实体的 ",(0,i.jsx)(s.code,{children:"supported_features"})," 和 ",(0,i.jsx)(s.code,{children:"entity_config"})," 中指定的 ",(0,i.jsx)(s.code,{children:"mode"})," 列表，控制 ",(0,i.jsx)(s.code,{children:"on / off"}),"、",(0,i.jsx)(s.code,{children:"play / pause"}),"、",(0,i.jsx)(s.code,{children:"play / stop"})," 或 ",(0,i.jsx)(s.code,{children:"mute"}),"。"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"media_player"}),(0,i.jsx)(s.td,{children:"TelevisionMediaPlayer"}),(0,i.jsxs)(s.td,{children:["所有 ",(0,i.jsx)(s.code,{children:"device_class"})," 为 ",(0,i.jsx)(s.code,{children:"tv"})," 的媒体播放器。在 HomeKit 中表示为电视和遥控器配件，根据实体的 ",(0,i.jsx)(s.code,{children:"supported_features"})," 控制 ",(0,i.jsx)(s.code,{children:"on / off"}),"、",(0,i.jsx)(s.code,{children:"play / pause"}),"、",(0,i.jsx)(s.code,{children:"select source"})," 或 ",(0,i.jsx)(s.code,{children:"volume increase / decrease"}),"。需要 iOS 12.2/macOS 10.14.4 或更高版本。"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"media_player"}),(0,i.jsx)(s.td,{children:"ReceiverMediaPlayer"}),(0,i.jsxs)(s.td,{children:["所有 ",(0,i.jsx)(s.code,{children:"device_class"})," 为 ",(0,i.jsx)(s.code,{children:"receiver"})," 的媒体播放器。在 HomeKit 中表示为接收器和遥控器配件，根据实体的 ",(0,i.jsx)(s.code,{children:"supported_features"})," 控制 ",(0,i.jsx)(s.code,{children:"on / off"}),"、",(0,i.jsx)(s.code,{children:"play / pause"}),"、",(0,i.jsx)(s.code,{children:"select source"})," 或 ",(0,i.jsx)(s.code,{children:"volume increase / decrease"}),"。需要 iOS 12.2/macOS 10.14.4 或更高版本。"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"sensor"}),(0,i.jsx)(s.td,{children:"TemperatureSensor"}),(0,i.jsxs)(s.td,{children:["所有 ",(0,i.jsx)(s.code,{children:"unit_of_measurement"})," 为 ",(0,i.jsx)(s.code,{children:"°C"})," 或 ",(0,i.jsx)(s.code,{children:"°F"})," 且 ",(0,i.jsx)(s.code,{children:"device_class"})," 为 ",(0,i.jsx)(s.code,{children:"temperature"})," 的传感器。"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"sensor"}),(0,i.jsx)(s.td,{children:"HumiditySensor"}),(0,i.jsxs)(s.td,{children:["所有 ",(0,i.jsx)(s.code,{children:"unit_of_measurement"})," 为 ",(0,i.jsx)(s.code,{children:"%"})," 且 ",(0,i.jsx)(s.code,{children:"device_class"})," 为 ",(0,i.jsx)(s.code,{children:"humidity"})," 的传感器。"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"sensor"}),(0,i.jsx)(s.td,{children:"AirQualitySensor"}),(0,i.jsxs)(s.td,{children:["所有 ",(0,i.jsx)(s.code,{children:"entity_id"})," 中包含 ",(0,i.jsx)(s.code,{children:"gas"}),"/",(0,i.jsx)(s.code,{children:"pm10"}),"/",(0,i.jsx)(s.code,{children:"pm25"}),"，或 ",(0,i.jsx)(s.code,{children:"device_class"})," 为 ",(0,i.jsx)(s.code,{children:"gas"}),"/",(0,i.jsx)(s.code,{children:"pm10"}),"/",(0,i.jsx)(s.code,{children:"pm25"}),"/",(0,i.jsx)(s.code,{children:"nitrogen_dioxide"}),"/",(0,i.jsx)(s.code,{children:"ozone"}),"/",(0,i.jsx)(s.code,{children:"sulphur_dioxide"}),"/",(0,i.jsx)(s.code,{children:"volatile_organic_compounds"})," 的传感器。VOC 映射使用世界卫生组织（WHO）发布的欧洲 IAQ 指南。"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"sensor"}),(0,i.jsx)(s.td,{children:"CarbonMonoxideSensor"}),(0,i.jsxs)(s.td,{children:["所有 ",(0,i.jsx)(s.code,{children:"device_class"})," 为 ",(0,i.jsx)(s.code,{children:"carbon_monoxide"})," 的传感器"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"sensor"}),(0,i.jsx)(s.td,{children:"CarbonDioxideSensor"}),(0,i.jsxs)(s.td,{children:["所有 ",(0,i.jsx)(s.code,{children:"entity_id"})," 中包含 ",(0,i.jsx)(s.code,{children:"co2"}),"，或 ",(0,i.jsx)(s.code,{children:"device_class"})," 为 ",(0,i.jsx)(s.code,{children:"carbon_dioxide"})," 的传感器"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"传感器"}),(0,i.jsx)(s.td,{children:"LightSensor"}),(0,i.jsxs)(s.td,{children:["所有 ",(0,i.jsx)(s.code,{children:"unit_of_measurement"})," 为 ",(0,i.jsx)(s.code,{children:"lm"})," 或 ",(0,i.jsx)(s.code,{children:"lx"}),"，或 ",(0,i.jsx)(s.code,{children:"device_class"})," 为 ",(0,i.jsx)(s.code,{children:"illuminance"})," 的传感器"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"开关"}),(0,i.jsx)(s.td,{children:"Switch"}),(0,i.jsxs)(s.td,{children:["默认表示为开关，但可以通过 ",(0,i.jsx)(s.code,{children:"entity_config"})," 中的 ",(0,i.jsx)(s.code,{children:"type"})," 进行更改。阀门开关（类型为 ",(0,i.jsx)(s.code,{children:"faucet"}),"、",(0,i.jsx)(s.code,{children:"shower"}),"、",(0,i.jsx)(s.code,{children:"sprinkler"})," 或 ",(0,i.jsx)(s.code,{children:"valve"}),"）可以通过 ",(0,i.jsx)(s.code,{children:"linked_valve_duration"})," 和 ",(0,i.jsx)(s.code,{children:"linked_valve_end_time"})," 进行关联。"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"water_heater"}),(0,i.jsx)(s.td,{children:"WaterHeater"}),(0,i.jsxs)(s.td,{children:["所有 ",(0,i.jsx)(s.code,{children:"water_heater"})," 设备。"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"device_automation"}),(0,i.jsx)(s.td,{children:"DeviceTriggerAccessory"}),(0,i.jsx)(s.td,{children:"所有支持触发器的设备。"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"阀门"}),(0,i.jsx)(s.td,{children:"Valve"}),(0,i.jsxs)(s.td,{children:["默认表示为通用阀门，但可以通过 ",(0,i.jsx)(s.code,{children:"entity_config"})," 中的 ",(0,i.jsx)(s.code,{children:"type"})," 进行更改。阀门实体（类型为 ",(0,i.jsx)(s.code,{children:"faucet"}),"、",(0,i.jsx)(s.code,{children:"shower"}),"、",(0,i.jsx)(s.code,{children:"sprinkler"})," 或 ",(0,i.jsx)(s.code,{children:"valve"}),"）可以通过 ",(0,i.jsx)(s.code,{children:"linked_valve_duration"})," 和 ",(0,i.jsx)(s.code,{children:"linked_valve_end_time"})," 进行关联。"]})]})]})]}),`
`,(0,i.jsxs)(s.h1,{id:"设备触发器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备触发器",children:"#"}),"设备触发器"]}),`
`,(0,i.jsxs)(s.p,{children:["支持触发器的设备可以通过在 ",(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})})," 中访问桥接器的选项来添加到桥接器中。"]}),`
`,(0,i.jsxs)(s.p,{children:["桥接的设备触发器在无状态可编程开关上表示为单次按下按钮。这允许在设备触发器触发时运行 HomeKit 自动化。由于 Apple Home 应用目前只显示按钮的编号而不显示名称，用户可能会发现在 ",(0,i.jsx)(s.code,{children:"Eve for HomeKit"})," 应用中更容易识别按钮的名称。"]}),`
`,(0,i.jsxs)(s.h2,{id:"ios-遥控小组件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ios-遥控小组件",children:"#"}),"iOS 遥控小组件"]}),`
`,(0,i.jsxs)(s.p,{children:["以 ",(0,i.jsx)(s.code,{children:"TelevisionMediaPlayer"})," 和 ",(0,i.jsx)(s.code,{children:"ReceiverMediaPlayer"})," 暴露的实体可以在控制中心的 Apple 遥控器小组件中进行控制。播放、暂停、音量增大和音量减小应根据实体的 ",(0,i.jsx)(s.code,{children:"supported_features"})," 开箱即用。但是，如果您的电视可以通过 ",(0,i.jsx)(s.code,{children:"media_player"})," 实体之外的其他方式控制（例如，向红外发射器执行操作），则可以构建自动化来利用这些事件。"]}),`
`,(0,i.jsxs)(s.p,{children:["当在控制中心遥控小组件中按下某个按键时，将触发 ",(0,i.jsx)(s.code,{children:"homekit_tv_remote_key_pressed"})," 事件。按键名称将在事件数据的 ",(0,i.jsx)(s.code,{children:"key_name"})," 字段中提供。示例："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" homekit_tv_remote_key_pressed"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        key_name"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" arrow_right"})]}),`
`,(0,i.jsx)(s.span,{className:"line"}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"  # Send the arrow right key via a Broadlink IR blaster"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" remote.send_command"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" remote.living_room_ir_blaster"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        command"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" b64:YOUR_IR_CODE"})]})]})})}),`
`,(0,i.jsxs)(s.h2,{id:"事件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,i.jsxs)(s.p,{children:["HomeKit 集成会发出 ",(0,i.jsx)(s.code,{children:"homekit_state_change"})," 事件。这些事件可用于自动化中，以了解实体的状态何时从 HomeKit 发生更改。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example for handling a HomeKit event"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" homekit_state_change"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" cover.garage_door"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" open_cover"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" persistent_notification.create"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        message"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "The garage door got opened via HomeKit"'})]})]})})}),`
`,(0,i.jsxs)(s.h2,{id:"动作列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"所有或部分设备间歇性无响应",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所有或部分设备间歇性无响应",children:"#"}),"所有或部分设备间歇性无响应"]}),`
`,(0,i.jsxs)(s.p,{children:["HomeKit 很大程度上依赖您的家庭中枢来跟踪蓝牙设备。此外，每个家庭中枢都必须跟踪您桥接的每个 HomeKit 配件。如果您有很多配件，尤其是摄像头或蓝牙设备，",(0,i.jsx)(s.strong,{children:"请考虑在较旧的家庭中枢上禁用 HomeKit"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"以下测试是在-home-assistant-20216hap-python-350和-iostvos-146-上进行的",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#以下测试是在-home-assistant-20216hap-python-350和-iostvos-146-上进行的",children:"#"}),"以下测试是在 Home Assistant 2021.6（HAP-python 3.5.0）和 iOS/tvOS 14.6 上进行的"]}),`
`,(0,i.jsx)(s.p,{children:"以下家庭中枢在测试 400 个配件时表现出色："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"HomePod"}),`
`,(0,i.jsx)(s.li,{children:"HomePod Mini"}),`
`,(0,i.jsx)(s.li,{children:"Apple TV 4k Gen 2（使用以太网而非 Wi-Fi 时效果最佳）"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"以下家庭中枢在测试 300 个配件时表现出色："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Apple TV 4k Gen 1（使用以太网而非 Wi-Fi 时效果最佳）"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"以下家庭中枢被报告在配件较多时会出现问题："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Apple TV HD"}),`
`,(0,i.jsx)(s.li,{children:"各种 iPad 型号"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"通过-yaml-创建时的重置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过-yaml-创建时的重置",children:"#"}),"通过 YAML 创建时的重置"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})})," 面板中删除 ",(0,i.jsx)(s.code,{children:"HomeKit"})," 集成。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"重启"})," Home Assistant。"]}),`
`,(0,i.jsx)(s.li,{children:"配置将自动从 YAML 重新导入。"}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"#setup",children:"配对桥接器或配件"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"通过-集成-面板创建时的重置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过-集成-面板创建时的重置",children:"#"}),"通过 ",(0,i.jsx)(s.strong,{children:"集成"})," 面板创建时的重置"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"集成"})," 面板中删除 ",(0,i.jsx)(s.code,{children:"HomeKit"})," 集成。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"集成"})," 面板中重新创建 ",(0,i.jsx)(s.code,{children:"HomeKit"})," 集成。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"#setup",children:"配对桥接器或配件"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"配对期间的错误",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配对期间的错误",children:"#"}),"配对期间的错误"]}),`
`,(0,i.jsxs)(s.p,{children:["如果您在配对期间遇到任何问题，请确保将以下内容添加到您的 ",(0,i.jsx)(s.code,{children:"configuration.yaml"})," 中，以尝试确定问题所在。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"logger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" warning"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  logs"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    homeassistant.components.homekit"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    pyhap"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]})]})})}),`
`,(0,i.jsx)(s.p,{children:"按照上述说明进行重置。"}),`
`,(0,i.jsxs)(s.h3,{id:"最小配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#最小配置",children:"#"}),"最小配置"]}),`
`,(0,i.jsxs)(s.p,{children:["如果在尝试（",(0,i.jsx)(s.a,{href:"#errors-during-pairing",children:"配对期间的错误"}),"）中的步骤后配对仍然失败，可能是由某个特定实体引起的。尝试使用如下最小配置进行重置："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"homekit"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  filter"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    include_entities"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"demo.demo"})]})]})})}),`
`,(0,i.jsxs)(s.h4,{id:"pin-码未显示为持久状态",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pin-码未显示为持久状态",children:"#"}),"PIN 码未显示为持久状态"]}),`
`,(0,i.jsxs)(s.p,{children:["您可能已经配对了 ",(0,i.jsx)(s.code,{children:"Home Assistant Bridge"}),"。如果没有，请按照上述说明进行重置。"]}),`
`,(0,i.jsxs)(s.h4,{id:"home-assistant-bridge-未出现在家庭应用中用于配对",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-bridge-未出现在家庭应用中用于配对",children:"#"}),(0,i.jsx)(s.code,{children:"Home Assistant Bridge"})," 未出现在家庭应用中（用于配对）"]}),`
`,(0,i.jsx)(s.p,{children:"这通常与设置和网络有关。请务必检查下面的其他问题，但可能有用的方法包括："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"检查您的路由器配置"}),`
`,(0,i.jsxs)(s.li,{children:["尝试使用 Wi-Fi ",(0,i.jsx)(s.strong,{children:"和"})," 局域网"]}),`
`,(0,i.jsxs)(s.li,{children:["更改默认",(0,i.jsx)(s.a,{href:"#port",children:"端口"})]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"请记住，iOS 设备需要与 Home Assistant 设备处于同一本地网络中才能进行配对。"}),`
`,(0,i.jsxs)(s.h4,{id:"home-assistant-bridge-未出现在家庭应用中用于配对--docker",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-bridge-未出现在家庭应用中用于配对--docker",children:"#"}),(0,i.jsx)(s.code,{children:"Home Assistant Bridge"})," 未出现在家庭应用中（用于配对）- Docker"]}),`
`,(0,i.jsxs)(s.p,{children:["在您的 ",(0,i.jsx)(s.code,{children:"docker-compose.yaml"})," 中设置 ",(0,i.jsx)(s.code,{children:"network_mode: host"}),"。如果您还有其他问题，这个 ",(0,i.jsx)(s.a,{href:"https://github.com/home-assistant/core/issues/15692",rel:"noopener noreferrer",target:"_blank",children:"issue"})," 可能会有所帮助。"]}),`
`,(0,i.jsxs)(s.p,{children:["您也可以尝试在反射器模式下使用 ",(0,i.jsx)(s.code,{children:"avahi-daemon"}),"，并配合 ",(0,i.jsx)(s.code,{children:"advertise_ip"})," 选项，参见上文。"]}),`
`,(0,i.jsxs)(s.h4,{id:"home-assistant-bridge-未出现在家庭应用中用于配对--virtualbox",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-bridge-未出现在家庭应用中用于配对--virtualbox",children:"#"}),(0,i.jsx)(s.code,{children:"Home Assistant Bridge"})," 未出现在家庭应用中（用于配对）- VirtualBox"]}),`
`,(0,i.jsxs)(s.p,{children:["将网络模式配置为 ",(0,i.jsx)(s.code,{children:"networkbridge"}),"。否则 Home Assistant Bridge 将不会暴露到网络中。"]}),`
`,(0,i.jsxs)(s.h4,{id:"配件未出现在家庭应用中用于配对--使用-macvtap-适配器的-libvirt-qemukvm-虚拟机",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配件未出现在家庭应用中用于配对--使用-macvtap-适配器的-libvirt-qemukvm-虚拟机",children:"#"}),"配件未出现在家庭应用中（用于配对）- 使用 macvtap 适配器的 Libvirt QEMU/KVM 虚拟机"]}),`
`,(0,i.jsxs)(s.p,{children:["详情请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/zeroconf/index.html#troubleshooting",children:"零配置网络"}),"集成。"]}),`
`,(0,i.jsxs)(s.h4,{id:"配对卡住---zeroconf-错误",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配对卡住---zeroconf-错误",children:"#"}),"配对卡住 - zeroconf 错误"]}),`
`,(0,i.jsxs)(s.p,{children:["配对最终失败，您可能会看到错误消息 ",(0,i.jsx)(s.code,{children:"NonUniqueNameException"}),"，您可能需要在 ",(0,i.jsx)(s.code,{children:"zeroconf"})," 集成配置中启用 ",(0,i.jsx)(s.code,{children:"default_interface: true"}),"，并设置一个唯一的名称，例如 ",(0,i.jsx)(s.code,{children:"name: MyHASS42"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["如果您之前已经配对过（即使未成功），您可能需要删除 ",(0,i.jsx)(s.code,{children:".homekit.state"})," 文件才能再次成功配对。参见",(0,i.jsx)(s.a,{href:"#errors-during-pairing",children:"配对期间的错误"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"配对卡住---仅在调试配置下有效",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配对卡住---仅在调试配置下有效",children:"#"}),"配对卡住 - 仅在调试配置下有效"]}),`
`,(0,i.jsxs)(s.p,{children:["当过滤器设置为仅包含 ",(0,i.jsx)(s.code,{children:"demo.demo"})," 时配对正常，但在正常配置下失败。参见",(0,i.jsx)(s.a,{href:"#specific-entity-doesnt-work",children:"特定实体不起作用"})]}),`
`,(0,i.jsxs)(s.h4,{id:"配对卡住---无错误",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配对卡住---无错误",children:"#"}),"配对卡住 - 无错误"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["确保您没有尝试添加超过 150 个配件，参见",(0,i.jsx)(s.a,{href:"#device-limit",children:"设备限制"}),"。在极少数情况下，您的某个实体与 HomeKit 集成不兼容。使用",(0,i.jsx)(s.a,{href:"#configure-filter",children:"过滤器"}),"找出是哪一个。欢迎在 ",(0,i.jsx)(s.code,{children:"home-assistant"})," 仓库中提交新的 issue，以便我们解决它。"]}),`
`,(0,i.jsxs)(s.li,{children:["检查日志，并搜索 ",(0,i.jsx)(s.code,{children:"Starting accessory Home Assistant Bridge on address"}),"。确保 Home Assistant Bridge 连接到了正确的网络接口。如果没有，请显式设置 ",(0,i.jsx)(s.code,{children:"homekit.ip_address"})," 配置变量。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"正常使用中的问题",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#正常使用中的问题",children:"#"}),"正常使用中的问题"]}),`
`,(0,i.jsxs)(s.h4,{id:"桥接器自发解除配对",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#桥接器自发解除配对",children:"#"}),"桥接器自发解除配对"]}),`
`,(0,i.jsxs)(s.p,{children:["多位用户报告 iOS 12 及更早版本的设备会自发移除配对。请确保所有对家庭拥有管理员权限的 iOS 设备都运行 iOS 13 或更高版本。如果您无法将设备更新到 iOS 13，请在设备的 iCloud 设置中禁用 ",(0,i.jsx)(s.code,{children:"Home"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"我的实体没有显示",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我的实体没有显示",children:"#"}),"我的实体没有显示"]}),`
`,(0,i.jsxs)(s.p,{children:["检查您的实体的域是否",(0,i.jsx)(s.a,{href:"#supported-integrations",children:"受支持"}),"。如果是，请检查您的",(0,i.jsx)(s.a,{href:"#configure-filter",children:"过滤器"}),"设置。确保拼写正确，尤其是在使用 ",(0,i.jsx)(s.code,{children:"include_entities"})," 时。"]}),`
`,(0,i.jsxs)(s.h4,{id:"homekit-在第二个-home-assistant-实例上不起作用",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#homekit-在第二个-home-assistant-实例上不起作用",children:"#"}),"HomeKit 在第二个 Home Assistant 实例上不起作用"]}),`
`,(0,i.jsxs)(s.p,{children:["要在同一本地网络上将 HomeKit 集成与多个不同的 Home Assistant 实例一起使用，您需要为其中至少一个设置自定义名称。",(0,i.jsx)(s.a,{href:"#name",children:"config/name"})]}),`
`,(0,i.jsxs)(s.h4,{id:"特定实体不起作用",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#特定实体不起作用",children:"#"}),"特定实体不起作用"]}),`
`,(0,i.jsxs)(s.p,{children:["尽管我们尽了最大努力，但仍有一些实体尚不能与 HomeKit 集成一起使用。结果是配对完全失败，或者所有 Home Assistant 配件都停止工作。使用过滤器确定是哪个实体导致了问题。最好的方法是逐步添加更多实体进行配对尝试。如果成功，请取消配对并重复，直到找到导致问题的实体。为了帮助他人和开发者，请在此处提交新的 issue：",(0,i.jsx)(s.a,{href:"https://github.com/home-assistant/core/issues/new",rel:"noopener noreferrer",target:"_blank",children:"core/issues/new"})]}),`
`,(0,i.jsxs)(s.p,{children:["如果您的 iCloud 账户登录了任何 iOS 12.x 设备，",(0,i.jsx)(s.code,{children:"device_class: tv"})," 或 ",(0,i.jsx)(s.code,{children:"device_class: receiver"})," 的媒体播放器实体可能会触发此情况。过滤该实体或将 iOS 12.x 设备从 iCloud 注销，重启其他设备后应该可以解决此问题。"]}),`
`,(0,i.jsxs)(s.h4,{id:"所有配件都显示为无响应",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所有配件都显示为无响应",children:"#"}),"所有配件都显示为无响应"]}),`
`,(0,i.jsx)(s.p,{children:"有报告称路由器中的 IGMP 设置会导致 HomeKit 出现问题。这导致 Home Assistant（重新）启动几分钟后，所有 Home Assistant HomeKit 配件都停止响应。如果您遇到此问题，请仔细检查路由器的 IGMP 设置。默认的 IGMP 设置通常效果最好。"}),`
`,(0,i.jsxs)(s.p,{children:["参见",(0,i.jsx)(s.a,{href:"#specific-entity-doesnt-work",children:"特定实体不起作用"})]}),`
`,(0,i.jsxs)(s.h4,{id:"配件无响应---重启或更新后",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配件无响应---重启或更新后",children:"#"}),"配件无响应 - 重启或更新后"]}),`
`,(0,i.jsxs)(s.p,{children:["参见",(0,i.jsx)(s.a,{href:"#resetting-accessories",children:"重置配件"}),"和",(0,i.jsx)(s.a,{href:"#unpairing-and-re-pairing",children:"取消配对与重新配对"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"关联的电池传感器未被识别",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关联的电池传感器未被识别",children:"#"}),"关联的电池传感器未被识别"]}),`
`,(0,i.jsxs)(s.p,{children:["尝试从 HomeKit 中移除该实体，然后重新添加。如果您将此配置选项添加到 HomeKit 中已有的实体，则对该实体的配置选项所做的任何更改，在该配件从 HomeKit 中移除并重新添加之前都不会生效。参见",(0,i.jsx)(s.a,{href:"#resetting-accessories",children:"重置配件"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"我的媒体播放器没有显示为电视或接收器配件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我的媒体播放器没有显示为电视或接收器配件",children:"#"}),"我的媒体播放器没有显示为电视或接收器配件"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"device_class: tv"})," 或 ",(0,i.jsx)(s.code,{children:"device_class: receiver"})," 的媒体播放器实体将在运行 iOS 12.2/macOS 10.14.4 或更高版本的设备上显示为电视或接收器配件。如有需要，请尝试从 HomeKit 中移除该实体然后重新添加，尤其是当该 ",(0,i.jsx)(s.code,{children:"media_player"})," 之前被暴露为一系列开关时。对现有配件所做的任何更改（包括更改支持的功能），在该配件从 HomeKit 中移除并重新添加之前都不会生效。参见",(0,i.jsx)(s.a,{href:"#resetting-accessories",children:"重置配件"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/integrations/universal/index.html#harmony-remote-example",children:"通用媒体播放器"}),"有一个示例，展示如何使用它来包装现有实体，使其能够在 HomeKit 中用作电视配件。"]}),`
`,(0,i.jsxs)(s.h4,{id:"无法控制电视媒体播放器的音量",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法控制电视媒体播放器的音量",children:"#"}),"无法控制电视媒体播放器的音量？"]}),`
`,(0,i.jsx)(s.p,{children:"音量和播放/暂停控件将显示在遥控应用或控制中心中。如果您的电视支持通过 Home Assistant 控制音量，您可以在屏幕上选中遥控器时，使用设备侧面的音量按钮来控制音量。"}),`
`,(0,i.jsxs)(s.h4,{id:"摄像头视频无法串流",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#摄像头视频无法串流",children:"#"}),"摄像头视频无法串流"]}),`
`,(0,i.jsxs)(s.p,{children:["确保 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/ffmpeg.html",children:(0,i.jsx)(s.code,{children:"ffmpeg"})})," 集成配置正确。验证您的视频流可以直接使用 ",(0,i.jsx)(s.code,{children:"ffplay <stream_source>"})," 或 ",(0,i.jsx)(s.a,{href:"https://www.videolan.org/",rel:"noopener noreferrer",target:"_blank",children:"VLC Media Player"})," 播放。如果您更改了摄像头的实体配置，可能需要",(0,i.jsx)(s.a,{href:"#resetting-accessories",children:"重置配件"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"摄像头串流不稳定或缓慢",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#摄像头串流不稳定或缓慢",children:"#"}),"摄像头串流不稳定或缓慢"]}),`
`,(0,i.jsxs)(s.p,{children:["如果您的摄像头支持原生 H.264 流，Home Assistant 可以避免转换视频流，这是一项开销很大的操作。要在通过 YAML 配置时启用原生 H.264 串流，请将 ",(0,i.jsx)(s.code,{children:"video_codec"})," 更改为 ",(0,i.jsx)(s.code,{children:"copy"}),"。要在通过 UI 设置 HomeKit 时允许原生 H.264 串流，请在 UI 中转到 ",(0,i.jsx)(s.strong,{children:"设置"})," > ",(0,i.jsx)(s.strong,{children:"设备与服务"}),"，点击您的 HomeKit Bridge 的 ",(0,i.jsx)(s.strong,{children:"选项"}),"，然后在 ",(0,i.jsx)(s.code,{children:"支持原生 H.264 流的摄像头"})," 屏幕上勾选您的摄像头对应的复选框。"]}),`
`,(0,i.jsxs)(s.h4,{id:"多个摄像头视频流",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#多个摄像头视频流",children:"#"}),"多个摄像头视频流"]}),`
`,(0,i.jsxs)(s.p,{children:["可以使用 ",(0,i.jsx)(s.code,{children:"stream_count"})," 配置选项配置多个视频流。"]}),`
`,(0,i.jsxs)(s.h4,{id:"摄像头音频无法串流",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#摄像头音频无法串流",children:"#"}),"摄像头音频无法串流"]}),`
`,(0,i.jsxs)(s.p,{children:["确保摄像头的实体配置中 ",(0,i.jsx)(s.code,{children:"support_audio"})," 为 ",(0,i.jsx)(s.code,{children:"True"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"摄像头移动通知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#摄像头移动通知",children:"#"}),"摄像头移动通知"]}),`
`,(0,i.jsxs)(s.p,{children:["可以通过 ",(0,i.jsx)(s.code,{children:"linked_motion_sensor"})," 配置设置关联移动传感器，以启用移动通知。"]}),`
`,(0,i.jsxs)(s.h4,{id:"门铃按钮通知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#门铃按钮通知",children:"#"}),"门铃按钮通知"]}),`
`,(0,i.jsxs)(s.p,{children:["可以通过 ",(0,i.jsx)(s.code,{children:"linked_doorbell_sensor"})," 配置设置关联门铃传感器，以启用移动通知。"]}),`
`,(0,i.jsxs)(s.h4,{id:"摄像头较多时-homekit-卡顿或设备响应缓慢",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#摄像头较多时-homekit-卡顿或设备响应缓慢",children:"#"}),"摄像头较多时 HomeKit 卡顿或设备响应缓慢"]}),`
`,(0,i.jsxs)(s.p,{children:["HomeKit 摄像头快照在拍摄快照期间会占用 HomeKit 连接。为避免此问题，请在",(0,i.jsx)(s.a,{href:"#mode",children:"配件模式"}),"下为每个摄像头创建一个单独的 ",(0,i.jsx)(s.code,{children:"HomeKit"})," 实例。"]}),`
`,(0,i.jsxs)(s.h4,{id:"重置配件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重置配件",children:"#"}),"重置配件"]}),`
`,(0,i.jsxs)(s.p,{children:["您可以使用",(0,i.jsx)(s.a,{href:"/home-assistant/actions/homekit.reset_accessory/index.html",children:"重置配件"}),"动作（action）配合一个或多个实体 ID 来重置配置可能已更改的配件。这在将媒体播放器的设备类别更改为 ",(0,i.jsx)(s.code,{children:"tv"}),"、关联电池，或 Home Assistant 为现有实体添加新的 HomeKit 功能支持时非常有用。"]}),`
`,(0,i.jsxs)(s.p,{children:["在较早版本的 Home Assistant 上，您可以通过从 HomeKit 中移除该实体（通过",(0,i.jsx)(s.a,{href:"#configure-filter",children:"过滤器"}),"）然后重新添加配件来重置配件。"]}),`
`,(0,i.jsx)(s.p,{children:"无论采用哪种策略，配件的行为都将如同首次设置一样，因此您需要恢复名称、分组、房间、场景和/或自动化设置。"}),`
`,(0,i.jsxs)(s.h4,{id:"取消配对与重新配对",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#取消配对与重新配对",children:"#"}),"取消配对与重新配对"]}),`
`,(0,i.jsxs)(s.p,{children:["HomeKit 集成会记住每个已配对设备的公钥。有时，由于配对失败，设备配对的公钥可能会丢失。如果一个或多个设备将配件显示为不可用，则可能需要取消配对并重新配对设备，以确保集成拥有每个已配对客户端的公钥。",(0,i.jsx)(s.a,{href:"/home-assistant/actions/homekit.unpair/index.html",children:"取消配对配件或桥接器"}),"动作将强制移除所有配对，并允许与配件重新配对。从 UI 设置 HomeKit 时，这避免了有时耗时的删除并创建新实例的过程。"]}),`
`,(0,i.jsx)(s.p,{children:"配件的行为将如同首次设置一样，因此您需要恢复名称、分组、房间、场景和/或自动化设置。"}),`
`,(0,i.jsxs)(s.h4,{id:"空气质量传感器实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#空气质量传感器实体",children:"#"}),"空气质量传感器实体"]}),`
`,(0,i.jsxs)(s.p,{children:["HomeKit 提供五个值来表示空气质量：优（Excellent）、良（Good）、一般（Fair）、较差（Inferior）和差（Poor）。对于 Home Assistant 中的 PM2.5 传感器实体，使用原始密度值（µg/m3）根据 ",(0,i.jsx)(s.a,{href:"https://www.epa.gov/system/files/documents/2024-02/pm-naaqs-air-quality-index-fact-sheet.pdf",rel:"noopener noreferrer",target:"_blank",children:"2024 年美国 AQI"})," 标准确定对应的值。映射如下："]}),`



































`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"HomeKit"}),(0,i.jsx)(s.th,{children:"美国 AQI"}),(0,i.jsx)(s.th,{children:"PM2.5 µg/m³"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Excellent"}),(0,i.jsx)(s.td,{children:"Good (0-50)"}),(0,i.jsx)(s.td,{children:"0.0 到 9.0"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Good"}),(0,i.jsx)(s.td,{children:"Moderate (51-100)"}),(0,i.jsx)(s.td,{children:"9.1 到 35.4"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Fair"}),(0,i.jsx)(s.td,{children:"Unhealthy for Sensitive Groups (101-150)"}),(0,i.jsx)(s.td,{children:"35.5 到 55.4"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Inferior"}),(0,i.jsx)(s.td,{children:"Unhealthy (151-200)"}),(0,i.jsx)(s.td,{children:"55.5 到 125.4"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Poor"}),(0,i.jsx)(s.td,{children:"Very Unhealthy (201+)"}),(0,i.jsx)(s.td,{children:"125.5+"})]})]})]}),`
`,(0,i.jsxs)(s.p,{children:["臭氧和二氧化硫传感器实体使用 8 小时臭氧和 1 小时二氧化硫的美国 AQI 断点进行映射。该值首先转换为 ppb。臭氧传感器可以以 ",(0,i.jsx)(s.code,{children:"ppb"}),"、",(0,i.jsx)(s.code,{children:"ppm"})," 或 ",(0,i.jsx)(s.code,{children:"µg/m³"})," 为单位报告。二氧化硫传感器可以以 ",(0,i.jsx)(s.code,{children:"ppb"})," 或 ",(0,i.jsx)(s.code,{children:"µg/m³"})," 为单位报告。没有单位或单位未在此列出的传感器，假定为以 ",(0,i.jsx)(s.code,{children:"µg/m³"})," 报告。映射如下："]}),`









































`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"HomeKit"}),(0,i.jsx)(s.th,{children:"美国 AQI"}),(0,i.jsx)(s.th,{children:"臭氧 ppb"}),(0,i.jsx)(s.th,{children:"二氧化硫 ppb"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Excellent"}),(0,i.jsx)(s.td,{children:"Good (0-50)"}),(0,i.jsx)(s.td,{children:"0 到 54"}),(0,i.jsx)(s.td,{children:"0 到 35"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Good"}),(0,i.jsx)(s.td,{children:"Moderate (51-100)"}),(0,i.jsx)(s.td,{children:"55 到 70"}),(0,i.jsx)(s.td,{children:"36 到 75"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Fair"}),(0,i.jsx)(s.td,{children:"Unhealthy for Sensitive Groups (101-150)"}),(0,i.jsx)(s.td,{children:"71 到 85"}),(0,i.jsx)(s.td,{children:"76 到 185"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Inferior"}),(0,i.jsx)(s.td,{children:"Unhealthy (151-200)"}),(0,i.jsx)(s.td,{children:"86 到 105"}),(0,i.jsx)(s.td,{children:"186 到 304"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Poor"}),(0,i.jsx)(s.td,{children:"Very Unhealthy (201+)"}),(0,i.jsx)(s.td,{children:"106+"}),(0,i.jsx)(s.td,{children:"305+"})]})]})]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(o,{...e})}):o(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fhomekit.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"手动配置",text:"手动配置",depth:2},{id:"设置",text:"设置",depth:2},{id:"迁移-home-assistant-安装",text:"迁移 Home Assistant 安装",depth:2},{id:"注意事项",text:"注意事项",depth:2},{id:"配件-id",text:"配件 ID",depth:3},{id:"设备数量限制",text:"设备数量限制",depth:3},{id:"多个-homekit-实例",text:"多个 HomeKit 实例",depth:3},{id:"恒温配件类型",text:"恒温配件类型",depth:3},{id:"配件模式",text:"配件模式",depth:3},{id:"homekit-secure-video",text:"HomeKit Secure Video",depth:3},{id:"配置过滤器",text:"配置过滤器",depth:2},{id:"docker-网络隔离",text:"Docker 网络隔离",depth:2},{id:"防火墙",text:"防火墙",depth:2},{id:"受支持的集成",text:"受支持的集成",depth:2},{id:"ios-遥控小组件",text:"iOS 遥控小组件",depth:2},{id:"事件",text:"事件",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"所有或部分设备间歇性无响应",text:"所有或部分设备间歇性无响应",depth:3},{id:"以下测试是在-home-assistant-20216hap-python-350和-iostvos-146-上进行的",text:"以下测试是在 Home Assistant 2021.6（HAP-python 3.5.0）和 iOS/tvOS 14.6 上进行的",depth:4},{id:"通过-yaml-创建时的重置",text:"通过 YAML 创建时的重置",depth:3},{id:"通过-集成-面板创建时的重置",text:"通过 **集成** 面板创建时的重置",depth:3},{id:"配对期间的错误",text:"配对期间的错误",depth:3},{id:"最小配置",text:"最小配置",depth:3},{id:"pin-码未显示为持久状态",text:"PIN 码未显示为持久状态",depth:4},{id:"home-assistant-bridge-未出现在家庭应用中用于配对",text:"`Home Assistant Bridge` 未出现在家庭应用中（用于配对）",depth:4},{id:"home-assistant-bridge-未出现在家庭应用中用于配对--docker",text:"`Home Assistant Bridge` 未出现在家庭应用中（用于配对）- Docker",depth:4},{id:"home-assistant-bridge-未出现在家庭应用中用于配对--virtualbox",text:"`Home Assistant Bridge` 未出现在家庭应用中（用于配对）- VirtualBox",depth:4},{id:"配件未出现在家庭应用中用于配对--使用-macvtap-适配器的-libvirt-qemukvm-虚拟机",text:"配件未出现在家庭应用中（用于配对）- 使用 macvtap 适配器的 Libvirt QEMU/KVM 虚拟机",depth:4},{id:"配对卡住---zeroconf-错误",text:"配对卡住 - zeroconf 错误",depth:4},{id:"配对卡住---仅在调试配置下有效",text:"配对卡住 - 仅在调试配置下有效",depth:4},{id:"配对卡住---无错误",text:"配对卡住 - 无错误",depth:4},{id:"正常使用中的问题",text:"正常使用中的问题",depth:3},{id:"桥接器自发解除配对",text:"桥接器自发解除配对",depth:4},{id:"我的实体没有显示",text:"我的实体没有显示",depth:4},{id:"homekit-在第二个-home-assistant-实例上不起作用",text:"HomeKit 在第二个 Home Assistant 实例上不起作用",depth:4},{id:"特定实体不起作用",text:"特定实体不起作用",depth:4},{id:"所有配件都显示为无响应",text:"所有配件都显示为无响应",depth:4},{id:"配件无响应---重启或更新后",text:"配件无响应 - 重启或更新后",depth:4},{id:"关联的电池传感器未被识别",text:"关联的电池传感器未被识别",depth:4},{id:"我的媒体播放器没有显示为电视或接收器配件",text:"我的媒体播放器没有显示为电视或接收器配件",depth:4},{id:"无法控制电视媒体播放器的音量",text:"无法控制电视媒体播放器的音量？",depth:4},{id:"摄像头视频无法串流",text:"摄像头视频无法串流",depth:4},{id:"摄像头串流不稳定或缓慢",text:"摄像头串流不稳定或缓慢",depth:4},{id:"多个摄像头视频流",text:"多个摄像头视频流",depth:4},{id:"摄像头音频无法串流",text:"摄像头音频无法串流",depth:4},{id:"摄像头移动通知",text:"摄像头移动通知",depth:4},{id:"门铃按钮通知",text:"门铃按钮通知",depth:4},{id:"摄像头较多时-homekit-卡顿或设备响应缓慢",text:"摄像头较多时 HomeKit 卡顿或设备响应缓慢",depth:4},{id:"重置配件",text:"重置配件",depth:4},{id:"取消配对与重新配对",text:"取消配对与重新配对",depth:4},{id:"空气质量传感器实体",text:"空气质量传感器实体",depth:4}],title:"HomeKit Bridge",headingTitle:"设备触发器",frontmatter:{title:"HomeKit Bridge",featured:!0,ha_release:.64,ha_domain:"homekit",ha_category:["Other ecosystems"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@bdraco"],ha_platforms:["diagnostics"],description:"在 Home Assistant 中设置 HomeKit Bridge 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置 HomeKit Bridge 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);