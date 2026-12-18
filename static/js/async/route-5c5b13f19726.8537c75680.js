"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["f0"],{cJm(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"等待模板",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#等待模板",children:"#"}),"等待模板"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"等待模板"}),"构建块会暂停自动化或脚本，直到模板为真。如果等待开始时模板已经为真，则后续步骤会立即运行。当后续步骤只应在某个事物处于特定状态时才运行，例如媒体播放器已停止时，可以使用它。"]}),`
`,(0,n.jsxs)(s.h2,{id:"在用户界面中使用此构建块",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此构建块",children:"#"}),"在用户界面中使用此构建块"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})})," 并选择一个自动化。要编辑脚本，请前往",(0,n.jsx)(s.strong,{children:"脚本"}),"标签页并选择该脚本。"]}),`
`,(0,n.jsxs)(s.li,{children:["在自动化的",(0,n.jsx)(s.strong,{children:"然后执行"}),"部分，或脚本的",(0,n.jsx)(s.strong,{children:"序列"}),"部分，选择",(0,n.jsx)(s.strong,{children:"添加动作"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择",(0,n.jsx)(s.strong,{children:"构建块"}),"，然后选择",(0,n.jsx)(s.strong,{children:"等待模板"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"等待模板"}),"中，输入要等待的模板，例如 ",(0,n.jsx)(s.code,{children:"{{ is_state('media_player.living_room', 'idle') }}"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["可选：在",(0,n.jsx)(s.strong,{children:"超时"}),"中，输入最长等待时间。"]}),`
`,(0,n.jsxs)(s.li,{children:["可选：若要在超时结束时停止自动化或脚本，请关闭",(0,n.jsx)(s.strong,{children:"超时后继续"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择",(0,n.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"用户界面中的选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户界面中的选项",children:"#"}),"用户界面中的选项"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Wait template"})}),"（必需）：要等待的模板。一旦模板为真，等待即结束。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Timeout"})}),"（可选）：最长等待时间。如果留空，自动化或脚本将一直等待直到模板为真。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Continue on timeout"})}),"（可选）：如果开启，即使模板不为真，超时结束后也会运行后续步骤。如果关闭，自动化或脚本将停止。默认开启。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"在-yaml-中使用此构建块",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此构建块",children:"#"}),"在 YAML 中使用此构建块"]}),`
`,(0,n.jsxs)(s.p,{children:["在 YAML 中，使用 ",(0,n.jsx)(s.code,{children:"wait_template"}),"："]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Wait until media player is stopped"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  wait_template: \"{{ is_state('media_player.living_room', 'idle') }}\""})})]})})}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{id:"wait-timeout"})}),`
`,(0,n.jsxs)(s.p,{children:["要最多等待 1 分钟，请添加 ",(0,n.jsx)(s.code,{children:"timeout"}),"："]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  wait_template: \"{{ is_state('binary_sensor.entrance', 'on') }}\""})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  timeout: "00:01:00"'})})]})})}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"wait_template"})}),"（",(0,n.jsx)(s.code,{children:"template"}),"，必需）：要等待的模板。一旦模板为真，等待即结束。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"timeout"})}),"（",(0,n.jsx)(s.code,{children:"[string, integer, float, map, template]"}),"，可选）：最长等待时间。使用与",(0,n.jsx)(s.a,{href:"/home-assistant/building-blocks/delay/index.html",children:"等待一段时间（delay）"}),"相同的格式，包括模板。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"continue_on_timeout"})}),"（",(0,n.jsx)(s.code,{children:"boolean"}),"，可选，默认 ",(0,n.jsx)(s.code,{children:"true"}),"）：如果为 ",(0,n.jsx)(s.code,{children:"true"}),"，超时结束后会运行后续步骤。如果为 ",(0,n.jsx)(s.code,{children:"false"}),"，自动化或脚本将停止。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"等待变量",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#等待变量",children:"#"}),"等待变量"]}),`
`,(0,n.jsxs)(s.p,{children:["等待结束后（无论是模板为真还是超时结束），",(0,n.jsx)(s.code,{children:"wait"})," 变量会显示结果："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"wait.completed"}),"：如果模板变为真，则为 ",(0,n.jsx)(s.code,{children:"true"}),"；如果超时先结束，则为 ",(0,n.jsx)(s.code,{children:"false"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"wait.remaining"}),"：超时的剩余时间（以秒为单位），如果未设置超时，则为 ",(0,n.jsx)(s.code,{children:"none"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"了解更多",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["如果等待开始时模板已经为真，后续步骤会立即运行。要等待等待开始之后发生的变化，请使用",(0,n.jsx)(s.a,{href:"/home-assistant/building-blocks/wait_for_trigger/index.html",children:(0,n.jsx)(s.strong,{children:"等待触发器"})}),"。有关此区别的更多信息，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/how-automations-react-to-changes/index.html#conditions-check-the-current-state",children:"条件检查当前状态"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["每当模板引用的实体状态发生变化时，都会重新检查模板。如果模板使用了 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/now/index.html",children:(0,n.jsx)(s.code,{children:"now()"})}),"，则每分钟开始时也会检查一次。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"超时后继续"}),"默认开启。要检查模板是否变为真，请使用 ",(0,n.jsx)(s.code,{children:"wait.completed"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"重启 Home Assistant 会停止正在等待的自动化和脚本。重启后它们不会继续运行。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,n.jsxs)(s.h3,{id:"脚本根据门是否打开采取不同的动作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#脚本根据门是否打开采取不同的动作",children:"#"}),"脚本：根据门是否打开采取不同的动作"]}),`
`,(0,n.jsxs)(s.p,{children:["此脚本最多等待 10 秒让门打开，然后使用 ",(0,n.jsx)(s.code,{children:"wait.completed"})," 来决定要做什么。"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"script"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  sequence:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - wait_template: \"{{ is_state('binary_sensor.door', 'on') }}\""})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      timeout: 10"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - if:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        - "{{ not wait.completed }}"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      then:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - action: script.door_did_not_open"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      else:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - action: script.turn_on"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            entity_id:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"              - script.door_did_open"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"              - script.play_fanfare"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["有关将",(0,n.jsx)(s.strong,{children:"等待模板"}),"和",(0,n.jsx)(s.strong,{children:"等待触发器"}),"结合使用并为两者设置一个超时的示例，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/building-blocks/wait_for_trigger/index.html#script-wait-a-total-of-10-seconds",children:"脚本：总共等待 10 秒"}),"。"]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fbuilding-blocks%2Fwait_template.md"]={toc:[{id:"在用户界面中使用此构建块",text:"在用户界面中使用此构建块",depth:2},{id:"用户界面中的选项",text:"用户界面中的选项",depth:3},{id:"在-yaml-中使用此构建块",text:"在 YAML 中使用此构建块",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"等待变量",text:"等待变量",depth:3},{id:"了解更多",text:"了解更多",depth:2},{id:"示例",text:"示例",depth:2},{id:"脚本根据门是否打开采取不同的动作",text:"脚本：根据门是否打开采取不同的动作",depth:3}],title:"等待模板",headingTitle:"等待模板",frontmatter:{title:"等待模板",building_block:"wait_template",category:"waiting",description:"暂停自动化或脚本，直到模板为真，可设置超时时间。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_building_blocks:["wait_for_trigger","delay"],search:!1},description:"暂停自动化或脚本，直到模板为真，可设置超时时间。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:a})}}]);