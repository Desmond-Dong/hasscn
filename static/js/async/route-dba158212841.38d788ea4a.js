"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["tw"],{UKs(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"重复多次",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重复多次",children:"#"}),"重复多次"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"重复多次"}),"构建模块按设定的次数运行一组动作。当您事先知道动作应该运行多少次时可以使用它，例如，让灯光闪烁 3 次。"]}),`
`,(0,i.jsxs)(e.h2,{id:"在用户界面中使用此构建模块",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此构建模块",children:"#"}),"在用户界面中使用此构建模块"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})})," 并选择一个自动化。要编辑脚本，请前往 ",(0,i.jsx)(e.strong,{children:"Scripts"})," 标签页并选择该脚本。"]}),`
`,(0,i.jsxs)(e.li,{children:["在自动化的 ",(0,i.jsx)(e.strong,{children:"Then do"})," 部分，或脚本的 ",(0,i.jsx)(e.strong,{children:"Sequence"})," 部分，选择 ",(0,i.jsx)(e.strong,{children:"Add action"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Blocks"}),"，然后选择 ",(0,i.jsx)(e.strong,{children:"Repeat multiple times"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Count"})," 中，输入运行动作的次数。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Actions"})," 下，选择 ",(0,i.jsx)(e.strong,{children:"Add action"}),"，并添加要重复的动作。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"用户界面中的选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户界面中的选项",children:"#"}),"用户界面中的选项"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Count"})}),"（必需）：运行动作的次数。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Actions"})}),"（必需）：要重复的动作。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"在-yaml-中使用此构建模块",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此构建模块",children:"#"}),"在 YAML 中使用此构建模块"]}),`
`,(0,i.jsxs)(e.p,{children:["在 YAML 中，将 ",(0,i.jsx)(e.code,{children:"repeat"})," 与 ",(0,i.jsx)(e.code,{children:"count"})," 和 ",(0,i.jsx)(e.code,{children:"sequence"})," 一起使用。次数可以是一个模板。模板在重复开始时渲染。此示例包含两个脚本。第二个脚本调用第一个脚本，让走廊的灯光闪烁 3 次："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"script"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  flash_light:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    mode: restart"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    sequence:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - action: light.turn_on"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'          entity_id: "light.{{ light }}"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - alias: \"Cycle light 'count' times\""})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        repeat:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'          count: "{{ count | int * 2 - 1 }}"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          sequence:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            - delay: 2"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            - action: light.toggle"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"              target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'                entity_id: "light.{{ light }}"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  flash_hallway_light:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    sequence:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      - alias: "Flash hallway light 3 times"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        action: script.flash_light"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          light: hallway"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          count: 3"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"repeat"})}),"（",(0,i.jsx)(e.code,{children:"list"}),"，必需）：要重复的动作。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"重复变量",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重复变量",children:"#"}),"重复变量"]}),`
`,(0,i.jsxs)(e.p,{children:["在动作重复期间，",(0,i.jsx)(e.code,{children:"repeat"})," 变量会显示当前正在运行的是第几轮："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"repeat.index"}),": 轮次的编号：",(0,i.jsx)(e.code,{children:"1"}),"、",(0,i.jsx)(e.code,{children:"2"}),"、",(0,i.jsx)(e.code,{children:"3"})," 等等。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"repeat.first"}),": 在第一轮期间为 ",(0,i.jsx)(e.code,{children:"true"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"repeat.last"}),": 在最后一轮期间为 ",(0,i.jsx)(e.code,{children:"true"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"小贴士",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#小贴士",children:"#"}),"小贴士"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"您可以在重复中使用任何构建模块，包括另一个重复。"}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(l,{...s})}):l(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fbuilding-blocks%2Frepeat_count.md"]={toc:[{id:"在用户界面中使用此构建模块",text:"在用户界面中使用此构建模块",depth:2},{id:"用户界面中的选项",text:"用户界面中的选项",depth:3},{id:"在-yaml-中使用此构建模块",text:"在 YAML 中使用此构建模块",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"重复变量",text:"重复变量",depth:3},{id:"小贴士",text:"小贴士",depth:2}],title:"重复多次",headingTitle:"重复多次",frontmatter:{title:"重复多次",building_block:"repeat_count",category:"repeating",description:"按设定的次数运行一组动作。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_building_blocks:["repeat_for_each","repeat_while","repeat_until"],search:!1},description:"按设定的次数运行一组动作。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:a})}}]);