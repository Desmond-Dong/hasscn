"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ov"],{ozj(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l"),l=n.r("A");function a(s){let e={a:"a",code:"code",details:"details",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"场景"}),"（Scenes）集成 让您可以在 Home Assistant 中使用场景。场景存储您希望一组实体具有的状态，并在激活时一步将它们重新设置。例如，“电影之夜”场景可以调暗电视背光、关闭吸顶灯，并将电视切换到正确的输入源。"]}),`
`,(0,i.jsxs)(e.p,{children:["每个场景都是一个实体，例如 ",(0,i.jsx)(e.code,{children:"scene.movie_night"}),"。您可以从仪表盘、自动化或脚本中激活它，也可以在它被激活时启动一个自动化。"]}),`
`,(0,i.jsxs)(e.p,{children:["要创建场景，请使用",(0,i.jsx)(e.a,{href:"/home-assistant/docs/scene/index.html#creating-a-scene-in-the-scene-editor",children:"场景编辑器"}),"。要了解场景是什么以及何时使用它们，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/scene/index.html",children:"场景"}),"。"]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/scenes/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/scenes.svg",alt:"Open Scenes in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(e.h2,{id:"来自其他集成的场景",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#来自其他集成的场景",children:"#"}),"来自其他集成的场景"]}),`
`,(0,i.jsxs)(e.p,{children:["一些集成，例如 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/hue/index.html",children:"Philips Hue"}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/mqtt/index.html",children:"MQTT"})," 和 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/knx/index.html",children:"KNX"}),"，提供它们自己的场景。这些场景也是场景实体，您可以用相同的方式激活它们。当您激活其中一个时，Home Assistant 会通知该集成去激活它，由该集成或设备决定发生什么变化。这就是为什么您无法在场景编辑器中更改这些场景。您需要在集成管理其场景的地方管理它们。例如，您在 Hue 应用中创建 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/hue/index.html#scenes",children:"Hue 场景"}),"，在 KNX 面板或 YAML 中创建 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/knx/index.html#scene",children:"KNX 场景"}),"，在 YAML 中或通过 MQTT 发现创建 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/scene.mqtt/index.html",children:"MQTT 场景"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"场景的状态",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景的状态",children:"#"}),"场景的状态"]}),`
`,(0,i.jsxs)(e.p,{children:["场景没有开或关的状态。激活场景会设置其实体的状态，但之后没有东西可以关闭。要回到之前的状态，请激活另一个场景，或者先用",(0,i.jsx)(e.a,{href:"/home-assistant/actions/scene.create/index.html",children:(0,i.jsx)(e.strong,{children:"创建场景"})}),"保存当前状态。"]}),`
`,(0,i.jsx)(e.p,{children:"场景实体的状态是场景上次被激活的日期和时间。Home Assistant 会在重启后保留它。"}),`
`,(0,i.jsxs)(e.p,{className:"img",children:[`
`,(0,i.jsx)(e.img,{src:"/home-assistant/images/integrations/scene/state_scene.png",alt:"Screenshot showing the state of a scene entity in the States tab of Tools."}),`
截图显示在 [![Open **Settings** > **Tools** > **States** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_states.svg)](https://my.home-assistant.io/redirect/tools_states/) 中场景实体的状态
`]}),`
`,(0,i.jsx)(e.p,{children:"此外，该实体还可能具有以下状态："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"不可用"}),"（Unavailable）：实体当前不可用。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"未知"}),"（Unknown）：状态尚不清楚。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["来自场景编辑器、YAML 或",(0,i.jsx)(e.strong,{children:"创建场景"}),"动作的场景具有以下属性："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"entity_id"}),"：场景中的实体。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"id"}),"：场景的唯一 ID（如果它有 ID 的话）。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"在-yaml-中定义场景",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中定义场景",children:"#"}),"在 YAML 中定义场景"]}),`
`,(0,i.jsxs)(e.p,{children:["您在场景编辑器中创建的场景存储在 ",(0,i.jsx)(e.code,{children:"scenes.yaml"})," 文件中。您也可以自己用 YAML 编写场景，例如，直接写在您的 ",(0,i.jsx)(e.code,{children:"configuration.yaml"})," 文件中。只有 ",(0,i.jsx)(e.code,{children:"scenes.yaml"})," 中的场景才能在场景编辑器中编辑。"]}),`
`,(0,i.jsxs)(e.p,{children:["在 ",(0,i.jsx)(e.code,{children:"entities"})," 下，您列出实体应具有的状态，而不是达到这些状态的动作："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"scene"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Romantic"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    icon"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "mdi:flower-tulip"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entities"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      light.tv_back_light"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      light.ceiling"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        state"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        brightness"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 200"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        color_mode"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "xy"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        xy_color"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"0.33"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"0.66"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Movies"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entities"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      light.tv_back_light"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        state"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        brightness"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 125"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      light.ceiling"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "off"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      media_player.sony_bravia_tv"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        state"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        source"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "HDMI 1"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Standard"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entities"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      light.tv_back_light"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        state"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "off"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      light.ceiling"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        state"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        brightness"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 125"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        color_mode"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "white"'})]})]})})}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 场景的唯一 ID。您在场景编辑器中创建的场景会自动获得一个。没有 ID，您就无法在场景编辑器中编辑该场景，也无法在 UI 中更改场景实体的设置，例如其区域或类别。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 场景的友好名称。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"icon"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 场景的图标。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"entities"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要控制的实体及其期望的状态。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" map"})]})]})})}),`
`,(0,i.jsx)(e.p,{children:"有两种方式定义实体的状态："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`仅状态
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["例如，",(0,i.jsx)(e.code,{children:'light.tv_back_light: "on"'}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`带属性的状态
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["例如，灯的亮度和颜色。在实体下方添加 ",(0,i.jsx)(e.code,{children:"state"})," 和属性。要查找实体的属性，请前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_states/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_states.svg",alt:"Open Settings > Tools > States in your Home Assistant instance."})}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"在场景编辑器中编辑-yaml-场景",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在场景编辑器中编辑-yaml-场景",children:"#"}),"在场景编辑器中编辑 YAML 场景"]}),`
`,(0,i.jsxs)(e.p,{children:["如果您在另一个 YAML 文件中编写了场景，例如直接写在您的 ",(0,i.jsx)(e.code,{children:"configuration.yaml"})," 文件中，您可以将其移动到 ",(0,i.jsx)(e.code,{children:"scenes.yaml"}),"，以便在场景编辑器中编辑它。您的 ",(0,i.jsx)(e.code,{children:"configuration.yaml"})," 文件通过 ",(0,i.jsx)(e.code,{children:"scene: !include scenes.yaml"})," 加载 ",(0,i.jsx)(e.code,{children:"scenes.yaml"}),"。这一行默认是存在的。请检查您的 ",(0,i.jsx)(e.code,{children:"configuration.yaml"})," 文件中是否有它，如果缺失，请添加它。如果您的 ",(0,i.jsx)(e.code,{children:"configuration.yaml"})," 文件中已经有一个用于其他场景的 ",(0,i.jsx)(e.code,{children:"scene:"})," 部分，请给该部分加上标签，例如 ",(0,i.jsx)(e.code,{children:"scene manual:"}),"，因为每个键只能使用一次。"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["将场景从其旧文件复制到 ",(0,i.jsx)(e.code,{children:"scenes.yaml"}),"。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"scenes.yaml"})," 是一个列表，所以每个场景都以 ",(0,i.jsx)(e.code,{children:"-"})," 开头。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["给场景一个 ",(0,i.jsx)(e.code,{children:"id"}),"。",(0,i.jsx)(e.code,{children:"id"})," 可以是任何文本，只要没有其他场景使用它："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example scenes.yaml entry"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "romantic"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Romantic"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entities"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    light.tv_back_light"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    light.ceiling"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      state"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      brightness"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 200"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      color_mode"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "xy"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      xy_color"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"0.33"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"0.66"})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"从其旧文件中删除该场景。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果您把它留在那里，Home Assistant 会加载两份副本，您就会有两个相同的场景。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"#reloading-scenes",children:"重新加载场景"}),"。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"结果：该场景会出现在场景编辑器中，您可以在那里编辑它。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsxs)(e.p,{children:[`
当您在编辑器中保存场景时，`,(0,i.jsx)(e.code,{children:"scenes.yaml"})," 中的注释会丢失。"]})}),`
`,(0,i.jsxs)(e.h2,{id:"重新加载场景",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新加载场景",children:"#"}),"重新加载场景"]}),`
`,(0,i.jsx)(e.p,{children:"在 YAML 中更改场景后，您无需重启 Home Assistant 即可应用更改："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_yaml/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_yaml.svg",alt:"Open Settings > Tools > YAML in your Home Assistant instance."})}),"，在 ",(0,i.jsx)(e.strong,{children:"YAML configuration reloading"})," 下选择 ",(0,i.jsx)(e.strong,{children:"Scenes"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在自动化或脚本中，使用",(0,i.jsx)(e.a,{href:"/home-assistant/actions/scene.reload/index.html",children:(0,i.jsx)(e.strong,{children:"重新加载场景"})}),"动作。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["重新加载还会删除您通过",(0,i.jsx)(e.strong,{children:"创建场景"}),"动作创建的场景。"]}),`
`,(0,i.jsxs)(e.h2,{id:"触发器列表",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器列表",children:"#"}),"触发器列表"]}),`
`,(0,i.jsxs)(e.p,{children:["该集成目前尚未提供任何已记录在案的触发器。请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/triggers/index.html",children:"触发器参考"}),"以查看来自其他集成的触发器。"]}),`
`,(0,i.jsxs)(e.h2,{id:"动作列表",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"场景自动化示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景自动化示例",children:"#"}),"场景自动化示例"]}),`
`,(0,i.jsx)(e.p,{children:"以下示例展示了如何在自动化中使用场景。"}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(e.kbd,{children:"Cmd"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"自动化有人回家时缓慢激活场景",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化有人回家时缓慢激活场景",children:"#"}),"自动化：有人回家时缓慢激活场景"]}),`
`,(0,i.jsx)(e.p,{children:"当 Sweetheart 回家时，此自动化会激活 Romantic 场景。灯光会在 2.5 秒内逐渐过渡到新状态，而不是瞬间全部改变。过渡仅对支持过渡的灯有效。场景中的其他实体会立即改变。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：进入地理区域
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：Sweetheart"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"地理区域"}),"：Home"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：激活场景
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：Romantic"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"过渡时间"}),"：2.5"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"带过渡效果激活场景的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  - alias: "Activate the romantic scene when Sweetheart comes home"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - trigger: zone.entered"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: device_tracker.sweetheart"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        options:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          zone: zone.home"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - action: scene.turn_on"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: scene.romantic"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          transition: 2.5"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化窗户打开时关闭设备之后恢复它们",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化窗户打开时关闭设备之后恢复它们",children:"#"}),"自动化：窗户打开时关闭设备，之后恢复它们"]}),`
`,(0,i.jsx)(e.p,{children:"这两个自动化协同工作。当窗户打开时，第一个自动化将温控器和吸顶灯的当前状态保存到一个新场景中，然后将它们关闭。当窗户关闭时，第二个自动化激活该场景，一切恢复原状。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`自动化 1
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：窗户打开
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：窗户"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：创建场景
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"场景实体 ID"}),"：",(0,i.jsx)(e.code,{children:"before"})]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"实体快照"}),"：温控器和吸顶灯"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：关闭灯
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：吸顶灯"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：设置温控器 HVAC 模式
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：温控器"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"HVAC 模式"}),"：关闭"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`自动化 2
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：窗户关闭
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：窗户"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：激活场景
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：",(0,i.jsx)(e.code,{children:"scene.before"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"带时间窗保存与恢复状态的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  - alias: "Window opened"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - trigger: window.opened"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: binary_sensor.window"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - action: scene.create"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'          scene_id: "before"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          snapshot_entities:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            - climate.ecobee"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            - light.ceiling_lights"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - action: light.turn_off"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: light.ceiling_lights"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - action: climate.set_hvac_mode"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: climate.ecobee"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'          hvac_mode: "off"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  - alias: "Window closed"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - trigger: window.closed"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: binary_sensor.window"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - action: scene.turn_on"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: scene.before"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{id:"scene-doesnt-open-in-the-scene-editor"})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"场景无法在场景编辑器中打开"}),`
`,(0,i.jsxs)(e.h3,{id:"症状选择场景没有任何反应",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状选择场景没有任何反应",children:"#"}),"症状：选择场景没有任何反应"]}),`
`,(0,i.jsxs)(e.p,{children:["在 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/scenes/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/scenes.svg",alt:"Open Settings > Automations & scenes > Scenes in your Home Assistant instance."})})," 中，选择场景没有任何反应。该行显示 [mdi:pencil-off]，并带有 ",(0,i.jsx)(e.strong,{children:"Only scenes defined in scenes.yaml are editable."}),"，其菜单中的 ",(0,i.jsx)(e.strong,{children:"Rename"}),"、",(0,i.jsx)(e.strong,{children:"Duplicate"})," 和 ",(0,i.jsx)(e.strong,{children:"Delete"})," 呈灰色不可用。"]}),`
`,(0,i.jsxs)(e.h4,{id:"描述",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,i.jsxs)(e.p,{children:["该场景没有 ",(0,i.jsx)(e.code,{children:"id"}),"，因此场景编辑器无法打开它。这适用于没有 ",(0,i.jsx)(e.code,{children:"id"})," 的 YAML 场景、来自其他集成的场景，以及通过",(0,i.jsx)(e.strong,{children:"创建场景"}),"动作创建的临时场景。"]}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["对于 YAML 中的场景，将其移动到 ",(0,i.jsx)(e.code,{children:"scenes.yaml"}),"，并给它一个 ",(0,i.jsx)(e.code,{children:"id"}),"。具体步骤请参阅",(0,i.jsx)(e.a,{href:"#editing-a-yaml-scene-in-the-scene-editor",children:"在场景编辑器中编辑 YAML 场景"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["对于来自其他集成的场景，请在该集成管理其场景的地方更改它，例如在 Hue 应用或 KNX 面板中。详情请参阅",(0,i.jsx)(e.a,{href:"#scenes-from-other-integrations",children:"来自其他集成的场景"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["通过",(0,i.jsx)(e.strong,{children:"创建场景"}),"创建的临时场景无法编辑。要更改它，请使用相同的",(0,i.jsx)(e.strong,{children:"场景实体 ID"})," 再次运行",(0,i.jsx)(e.strong,{children:"创建场景"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{id:"scene-cant-be-edited-in-the-scene-editor"})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"场景无法在场景编辑器中编辑"}),`
`,(0,i.jsxs)(e.h3,{id:"症状only-scenes-in-scenesyaml-are-editable",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状only-scenes-in-scenesyaml-are-editable",children:"#"}),"症状：“Only scenes in scenes.yaml are editable”"]}),`
`,(0,i.jsxs)(e.p,{children:["当您打开场景时，场景编辑器显示 ",(0,i.jsx)(e.strong,{children:"Only scenes in scenes.yaml are editable."})]}),`
`,(0,i.jsxs)(e.h4,{id:"描述-1",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,i.jsxs)(e.p,{children:["该场景有 ",(0,i.jsx)(e.code,{children:"id"}),"，但它不在 ",(0,i.jsx)(e.code,{children:"scenes.yaml"})," 文件中，例如，因为它直接写在您的 ",(0,i.jsx)(e.code,{children:"configuration.yaml"})," 文件中。场景编辑器只能编辑 ",(0,i.jsx)(e.code,{children:"scenes.yaml"})," 中的场景。"]}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法-1",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["要在场景编辑器中编辑该场景，请将其移动到 ",(0,i.jsx)(e.code,{children:"scenes.yaml"}),"。具体步骤请参阅",(0,i.jsx)(e.a,{href:"#editing-a-yaml-scene-in-the-scene-editor",children:"在场景编辑器中编辑 YAML 场景"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["要将场景保留在其文件中，请在该文件中更改它，然后",(0,i.jsx)(e.a,{href:"#reloading-scenes",children:"重新加载场景"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{id:"scene-changes-in-yaml-dont-take-effect"})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"对场景的 YAML 更改不生效"}),`
`,(0,i.jsxs)(e.h3,{id:"症状激活场景仍然设置旧状态",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状激活场景仍然设置旧状态",children:"#"}),"症状：激活场景仍然设置旧状态"]}),`
`,(0,i.jsx)(e.p,{children:"您在 YAML 中更改了场景，但激活场景时仍然设置旧状态。"}),`
`,(0,i.jsxs)(e.h4,{id:"描述-2",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,i.jsx)(e.p,{children:"Home Assistant 在启动时或您重新加载场景时从 YAML 读取场景。"}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法-2",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"#reloading-scenes",children:"重新加载场景"}),"，或重启 Home Assistant。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{id:"create-scene-does-nothing-scene-would-be-empty"})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"创建场景无反应：场景将为空"}),`
`,(0,i.jsxs)(e.h3,{id:"症状没有创建场景也没有错误",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状没有创建场景也没有错误",children:"#"}),"症状：没有创建场景，也没有错误"]}),`
`,(0,i.jsxs)(e.p,{children:["您运行了",(0,i.jsx)(e.strong,{children:"创建场景"}),"动作，但没有创建场景，也没有错误。日志显示 ",(0,i.jsx)(e.code,{children:"Empty scenes are not allowed"}),"，通常在此之前会出现一条或多条类似 ",(0,i.jsx)(e.code,{children:"Entity light.ceiling_lights does not exist and therefore cannot be snapshotted"})," 的警告。"]}),`
`,(0,i.jsxs)(e.h4,{id:"描述-3",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-3",children:"#"}),"描述"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"创建场景"}),"会跳过",(0,i.jsx)(e.strong,{children:"实体快照"}),"中不存在的每个实体，例如由于实体 ID 拼写错误，或实体已被重命名或删除。如果没有剩余实体，且",(0,i.jsx)(e.strong,{children:"实体状态"}),"为空，则场景将为空，因此该动作不会创建它。"]}),`
`,(0,i.jsx)(e.p,{children:"如果只有部分实体不存在，场景仍会创建，但不包含这些实体。"}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法-3",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-3",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["检查",(0,i.jsx)(e.strong,{children:"实体快照"}),"中的实体 ID。要查找当前的实体 ID，请前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Settings > Devices & services > Entities in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"修正动作中的实体 ID，然后再次运行它。"}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{id:"create-scene-does-nothing-scene-already-exists"})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"创建场景无效果：场景已存在"}),`
`,(0,i.jsxs)(e.h3,{id:"症状场景未被创建或更改",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状场景未被创建或更改",children:"#"}),"症状：场景未被创建或更改"]}),`
`,(0,i.jsxs)(e.p,{children:["您运行了",(0,i.jsx)(e.strong,{children:"创建场景"}),"动作，但场景未被创建或更改。日志显示 ",(0,i.jsx)(e.code,{children:"The scene scene.my_scene already exists"}),"。"]}),`
`,(0,i.jsxs)(e.h4,{id:"描述-4",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-4",children:"#"}),"描述"]}),`
`,(0,i.jsxs)(e.p,{children:["具有该 ID 的场景已存在于场景编辑器或 YAML 中。",(0,i.jsx)(e.strong,{children:"创建场景"}),"只替换它自己创建的场景。"]}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法-4",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-4",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(e.p,{children:["使用不同的",(0,i.jsx)(e.strong,{children:"场景实体 ID"}),"。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{id:"create-scene-fails-entities-overlap"})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"创建场景失败：entities 与 snapshot_entities 不能重叠"}),`
`,(0,i.jsxs)(e.h3,{id:"症状entities-and-snapshot_entities-must-not-overlap",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状entities-and-snapshot_entities-must-not-overlap",children:"#"}),"症状：“entities and snapshot_entities must not overlap”"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"创建场景"}),"动作失败，错误消息显示 ",(0,i.jsx)(e.strong,{children:"entities and snapshot_entities must not overlap"}),"。"]}),`
`,(0,i.jsxs)(e.h4,{id:"描述-5",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-5",children:"#"}),"描述"]}),`
`,(0,i.jsxs)(e.p,{children:["同一个实体同时出现在",(0,i.jsx)(e.strong,{children:"实体状态"}),"和",(0,i.jsx)(e.strong,{children:"实体快照"}),"中。一个场景只能为每个实体存储一个状态。"]}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法-5",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-5",children:"#"}),"解决方法"]}),`
`,(0,i.jsx)(e.p,{children:"从两个字段之一中移除该实体。"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{id:"delete-scene-fails-not-created-with-create-scene"})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"删除场景失败：该场景不是由创建场景操作创建的"}),`
`,(0,i.jsxs)(e.h3,{id:"症状the-scene-scenemy_scene-is-not-created-with-action-scenecreate",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状the-scene-scenemy_scene-is-not-created-with-action-scenecreate",children:"#"}),"症状：“The scene scene.my_scene is not created with action scene.create”"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"删除场景"}),"动作失败，并显示 ",(0,i.jsxs)(e.strong,{children:["The scene scene.my_scene is not created with action ",(0,i.jsx)(e.code,{children:"scene.create"}),"."]})]}),`
`,(0,i.jsxs)(e.h4,{id:"描述-6",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-6",children:"#"}),"描述"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"删除场景"}),"只删除通过",(0,i.jsx)(e.strong,{children:"创建场景"}),"动作创建的场景。此场景来自场景编辑器或 YAML。"]}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法-6",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-6",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"对于来自场景编辑器的场景，请在场景编辑器中删除它。"}),`
`,(0,i.jsxs)(e.li,{children:["对于 YAML 中的场景，请从 YAML 文件中移除它，然后",(0,i.jsx)(e.a,{href:"#reloading-scenes",children:"重新加载场景"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{id:"delete-scene-fails-scene-from-another-integration"})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"删除场景失败：该场景来自其他集成"}),`
`,(0,i.jsxs)(e.h3,{id:"症状scenemy_scene-is-not-a-valid-entity-id-of-a-scene",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状scenemy_scene-is-not-a-valid-entity-id-of-a-scene",children:"#"}),"症状：“scene.my_scene is not a valid entity ID of a scene”"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"删除场景"}),"动作失败，并显示 ",(0,i.jsx)(e.strong,{children:"scene.my_scene is not a valid entity ID of a scene."})]}),`
`,(0,i.jsxs)(e.h4,{id:"描述-7",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-7",children:"#"}),"描述"]}),`
`,(0,i.jsxs)(e.p,{children:["该场景来自另一个集成，例如 Hue、KNX 或 MQTT。",(0,i.jsx)(e.strong,{children:"删除场景"}),"只删除通过",(0,i.jsx)(e.strong,{children:"创建场景"}),"动作创建的场景。"]}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法-7",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-7",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(e.p,{children:["在该集成管理其场景的地方删除该场景，例如在 Hue 应用中。详情请参阅",(0,i.jsx)(e.a,{href:"#scenes-from-other-integrations",children:"来自其他集成的场景"}),"。"]}),`
`]})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(a,{...s})}):a(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fscene.md"]={toc:[{id:"来自其他集成的场景",text:"来自其他集成的场景",depth:2},{id:"场景的状态",text:"场景的状态",depth:2},{id:"在-yaml-中定义场景",text:"在 YAML 中定义场景",depth:2},{id:"在场景编辑器中编辑-yaml-场景",text:"在场景编辑器中编辑 YAML 场景",depth:3},{id:"重新加载场景",text:"重新加载场景",depth:2},{id:"触发器列表",text:"触发器列表",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"场景自动化示例",text:"场景自动化示例",depth:2},{id:"自动化有人回家时缓慢激活场景",text:"自动化：有人回家时缓慢激活场景",depth:3},{id:"自动化窗户打开时关闭设备之后恢复它们",text:"自动化：窗户打开时关闭设备，之后恢复它们",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"症状选择场景没有任何反应",text:"症状：选择场景没有任何反应",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状only-scenes-in-scenesyaml-are-editable",text:"症状：“Only scenes in scenes.yaml are editable”",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"症状激活场景仍然设置旧状态",text:"症状：激活场景仍然设置旧状态",depth:3},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"症状没有创建场景也没有错误",text:"症状：没有创建场景，也没有错误",depth:3},{id:"描述-3",text:"描述",depth:4},{id:"解决方法-3",text:"解决方法",depth:4},{id:"症状场景未被创建或更改",text:"症状：场景未被创建或更改",depth:3},{id:"描述-4",text:"描述",depth:4},{id:"解决方法-4",text:"解决方法",depth:4},{id:"症状entities-and-snapshot_entities-must-not-overlap",text:"症状：“entities and snapshot_entities must not overlap”",depth:3},{id:"描述-5",text:"描述",depth:4},{id:"解决方法-5",text:"解决方法",depth:4},{id:"症状the-scene-scenemy_scene-is-not-created-with-action-scenecreate",text:"症状：“The scene scene.my_scene is not created with action scene.create”",depth:3},{id:"描述-6",text:"描述",depth:4},{id:"解决方法-6",text:"解决方法",depth:4},{id:"症状scenemy_scene-is-not-a-valid-entity-id-of-a-scene",text:"症状：“scene.my_scene is not a valid entity ID of a scene”",depth:3},{id:"描述-7",text:"描述",depth:4},{id:"解决方法-7",text:"解决方法",depth:4}],title:"Scenes",headingTitle:"",frontmatter:{title:"Scenes",ha_release:.15,ha_domain:"scene",related:[{docs:"/docs/scene/"},{title:"场景"}],ha_integration_type:"entity",ha_quality_scale:"internal",ha_codeowners:["@home-assistant/core"],description:"场景（Scene）可以一步将一组实体设置为保存的状态。了解场景集成提供了什么功能、如何在 YAML 中定义场景，以及如何在自动化中使用场景。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"场景（Scene）可以一步将一组实体设置为保存的状态。了解场景集成提供了什么功能、如何在 YAML 中定义场景，以及如何在自动化中使用场景。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:c})}}]);