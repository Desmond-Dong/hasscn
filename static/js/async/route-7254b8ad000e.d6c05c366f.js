"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["o5m"],{JjV(e,s,n){n.N(s);var i=n.r("X1"),r=n.r("l");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"当条件重复repeat-while",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#当条件重复repeat-while",children:"#"}),"当条件重复（Repeat while）"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Repeat while"}),"（当条件重复）构建块会在满足其条件的情况下持续运行一组动作。条件会在每一轮开始前检查。当你希望某些动作在某个条件为真时一直运行，例如在某个模式开启期间，就可以使用它。"]}),`
`,(0,i.jsxs)(s.h2,{id:"通过用户界面使用此构建块",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过用户界面使用此构建块",children:"#"}),"通过用户界面使用此构建块"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})})," 并选择一个自动化。要编辑脚本，请前往 ",(0,i.jsx)(s.strong,{children:"脚本"})," 标签页并选择该脚本。"]}),`
`,(0,i.jsxs)(s.li,{children:["在自动化的 ",(0,i.jsx)(s.strong,{children:"Then do"})," 部分，或脚本的 ",(0,i.jsx)(s.strong,{children:"Sequence"})," 部分，选择 ",(0,i.jsx)(s.strong,{children:"添加动作"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"块"}),"，然后选择 ",(0,i.jsx)(s.strong,{children:"Repeat while"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"While 条件"})," 下，选择 ",(0,i.jsx)(s.strong,{children:"添加条件"}),"，并添加下一轮必须满足的条件。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"动作"})," 下，选择 ",(0,i.jsx)(s.strong,{children:"添加动作"}),"，并添加要重复的动作。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"界面中的选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#界面中的选项",children:"#"}),"界面中的选项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"While conditions"})}),"（必需）：在每一轮开始前检查的",(0,i.jsx)(s.a,{href:"/home-assistant/conditions/index.html",children:"条件"}),"。只要所有条件都满足，动作就会一直运行。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Actions"})}),"（必需）：要重复的动作。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"在-yaml-中使用此构建块",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此构建块",children:"#"}),"在 YAML 中使用此构建块"]}),`
`,(0,i.jsxs)(s.p,{children:["在 YAML 中，使用 ",(0,i.jsx)(s.code,{children:"repeat"})," 配合 ",(0,i.jsx)(s.code,{children:"while"})," 和 ",(0,i.jsx)(s.code,{children:"sequence"}),"。此示例会在 ",(0,i.jsx)(s.code,{children:"input_boolean.do_something"})," 处于开启状态时重复运行某个脚本，并且最多重复 20 次："]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"script"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  do_something:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    sequence:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      - action: script.get_ready_for_something"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      - alias: "Repeat the sequence AS LONG AS the conditions are true"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        repeat:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          while:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            - condition: state"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"              entity_id: input_boolean.do_something"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'              state: "on"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            # Don't do it too many times"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            - condition: template"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'              value_template: "{{ repeat.index <= 20 }}"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          sequence:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            - action: script.something"})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"while"})," 也接受",(0,i.jsx)(s.a,{href:"/home-assistant/conditions/template/index.html#shorthand-notation",children:"模板条件的简写形式"}),"："]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  repeat:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    while: \"{{ is_state('sensor.mode', 'Home') and repeat.index < 10 }}\""})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    sequence:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      - action: script.something"})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"repeat"})}),"（",(0,i.jsx)(s.code,{children:"list"}),"，必需）：要重复的动作。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"repeat-变量",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#repeat-变量",children:"#"}),"repeat 变量"]}),`
`,(0,i.jsxs)(s.p,{children:["在动作重复执行期间，",(0,i.jsx)(s.code,{children:"repeat"})," 变量会显示当前正在运行的是第几轮。你也可以在条件中使用它："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"repeat.index"}),"：轮次编号：",(0,i.jsx)(s.code,{children:"1"}),"、",(0,i.jsx)(s.code,{children:"2"}),"、",(0,i.jsx)(s.code,{children:"3"}),"，依此类推。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"repeat.first"}),"：在第一轮期间为 ",(0,i.jsx)(s.code,{children:"true"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"注意事项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#注意事项",children:"#"}),"注意事项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"条件会在每一轮开始前检查。如果在开始时就不满足条件，动作完全不会运行。"}),`
`,(0,i.jsxs)(s.li,{children:["为确保重复能够结束，请添加基于 ",(0,i.jsx)(s.code,{children:"repeat.index"})," 的条件，例如 ",(0,i.jsx)(s.code,{children:"{{ repeat.index <= 20 }}"}),"。"]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fbuilding-blocks%2Frepeat_while.md"]={toc:[{id:"通过用户界面使用此构建块",text:"通过用户界面使用此构建块",depth:2},{id:"界面中的选项",text:"界面中的选项",depth:3},{id:"在-yaml-中使用此构建块",text:"在 YAML 中使用此构建块",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"repeat-变量",text:"repeat 变量",depth:3},{id:"注意事项",text:"注意事项",depth:2}],title:"当条件重复（Repeat while）",headingTitle:"当条件重复（Repeat while）",frontmatter:{title:"当条件重复（Repeat while）",building_block:"repeat_while",category:"repeating",description:"只要满足条件，就持续运行一组动作。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_building_blocks:["repeat_until","repeat_count","repeat_for_each"],search:!1},description:"只要满足条件，就持续运行一组动作。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:a})}}]);