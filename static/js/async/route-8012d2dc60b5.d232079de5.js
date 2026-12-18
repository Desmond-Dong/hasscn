"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["yd"],{iB(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"如果-则",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如果-则",children:"#"}),"如果-则"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"如果-则"}),"构建块仅在满足其条件时运行动作。可选地，如果不满足条件，则运行其他动作。当自动化或脚本需要根据情况执行不同操作时使用它，例如，仅在没有人在家时启动扫地机器人。"]}),`
`,(0,i.jsxs)(e.h2,{id:"在用户界面中使用此构建块",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此构建块",children:"#"}),"在用户界面中使用此构建块"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})})," 并选择一个自动化。要编辑脚本，请前往 ",(0,i.jsx)(e.strong,{children:"Scripts"})," 标签页并选择该脚本。"]}),`
`,(0,i.jsxs)(e.li,{children:["在自动化的 ",(0,i.jsx)(e.strong,{children:"Then do"})," 部分，或脚本的 ",(0,i.jsx)(e.strong,{children:"Sequence"})," 部分，选择 ",(0,i.jsx)(e.strong,{children:"Add action"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Blocks"}),"，然后选择 ",(0,i.jsx)(e.strong,{children:"If-then"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"If"})," 下，选择 ",(0,i.jsx)(e.strong,{children:"Add condition"}),"，并添加要检查的条件。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Then"})," 下，选择 ",(0,i.jsx)(e.strong,{children:"Add action"}),"，并添加在所有条件都满足时要运行的动作。"]}),`
`,(0,i.jsxs)(e.li,{children:["可选：在 ",(0,i.jsx)(e.strong,{children:"Else"})," 下，选择 ",(0,i.jsx)(e.strong,{children:"Add action"}),"，并添加在条件不满足时要运行的动作。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"用户界面中的选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户界面中的选项",children:"#"}),"用户界面中的选项"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"If"})}),"（必需）：要检查的",(0,i.jsx)(e.a,{href:"/home-assistant/conditions/index.html",children:"条件"}),"。所有条件都必须满足。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Then"})}),"（必需）：在所有条件都满足时要运行的动作。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Else"})}),"（可选）：在条件不满足时要运行的动作。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"在-yaml-中使用此构建块",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此构建块",children:"#"}),"在 YAML 中使用此构建块"]}),`
`,(0,i.jsxs)(e.p,{children:["在 YAML 中，使用 ",(0,i.jsx)(e.code,{children:"if"}),"、",(0,i.jsx)(e.code,{children:"then"}),"，以及可选的 ",(0,i.jsx)(e.code,{children:"else"}),"："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  if:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    - alias: "If no one is home"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      condition: state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: zone.home"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      state: "0"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  then:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    - alias: "Then start cleaning already!"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      action: vacuum.start"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        area_id: living_room"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  else:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.notify"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "Skipped cleaning, someone is home!"'})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"if"})}),"（",(0,i.jsx)(e.code,{children:"[list, template]"}),"，必需）：要检查的条件。所有条件都必须满足。你也可以使用模板。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"then"})}),"（",(0,i.jsx)(e.code,{children:"list"}),"，必需）：在所有条件都满足时要运行的动作。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"else"})}),"（",(0,i.jsx)(e.code,{children:"list"}),"，可选）：在条件不满足时要运行的动作。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"小贴士",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#小贴士",children:"#"}),"小贴士"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"If"})," 下的所有条件都必须满足。如果希望在任一条件满足时运行动作，请将它们放在 ",(0,i.jsx)(e.strong,{children:"Or"})," 条件中。"]}),`
`,(0,i.jsxs)(e.li,{children:["你可以在一个 ",(0,i.jsx)(e.strong,{children:"If-then"})," 中嵌套另一个 ",(0,i.jsx)(e.strong,{children:"If-then"}),"。如果你发现自己在 ",(0,i.jsx)(e.strong,{children:"Else"})," 下添加了越来越多的 ",(0,i.jsx)(e.strong,{children:"If-then"})," 构建块，请改用 ",(0,i.jsx)(e.a,{href:"/home-assistant/building-blocks/choose/index.html",children:(0,i.jsx)(e.strong,{children:"Choose"})}),"。"]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(l,{...s})}):l(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fbuilding-blocks%2Fif.md"]={toc:[{id:"在用户界面中使用此构建块",text:"在用户界面中使用此构建块",depth:2},{id:"用户界面中的选项",text:"用户界面中的选项",depth:3},{id:"在-yaml-中使用此构建块",text:"在 YAML 中使用此构建块",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"小贴士",text:"小贴士",depth:2}],title:"如果-则",headingTitle:"如果-则",frontmatter:{title:"如果-则",building_block:"if",category:"decisions",description:"仅在满足条件时运行动作，不满足时运行其他动作。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_building_blocks:["choose","condition"],search:!1},description:"仅在满足条件时运行动作，不满足时运行其他动作。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:a})}}]);