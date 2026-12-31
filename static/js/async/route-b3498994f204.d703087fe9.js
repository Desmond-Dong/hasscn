"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ivg"],{Go(s,n,e){e.N(n);var i=e.r("X1"),l=e.r("l");function r(s){let n={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...l.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(n.h1,{id:"选择",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择",children:"#"}),"选择"]}),`
`,(0,i.jsxs)(n.p,{children:[(0,i.jsx)(n.strong,{children:"选择"}),"（Choose）构建块有多个选项，每个选项都有自己的条件和动作。它会运行第一个所有条件都得到满足的选项中的动作。如果没有选项匹配，并且你添加了默认动作，它会运行默认动作。当自动化或脚本需要执行多种操作之一时使用它，例如在早晨、白天和夜晚执行不同操作。"]}),`
`,(0,i.jsxs)(n.h2,{id:"从用户界面使用此构建块",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此构建块",children:"#"}),"从用户界面使用此构建块"]}),`
`,(0,i.jsxs)(n.ol,{children:[`
`,(0,i.jsxs)(n.li,{children:["转到 ",(0,i.jsx)(n.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(n.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})})," 并选择一个自动化。要编辑脚本，请转到 ",(0,i.jsx)(n.strong,{children:"脚本"})," 选项卡并选择该脚本。"]}),`
`,(0,i.jsxs)(n.li,{children:["在自动化的 ",(0,i.jsx)(n.strong,{children:"然后执行"})," 部分，或脚本的 ",(0,i.jsx)(n.strong,{children:"序列"})," 部分，选择 ",(0,i.jsx)(n.strong,{children:"添加动作"}),"。"]}),`
`,(0,i.jsxs)(n.li,{children:["选择 ",(0,i.jsx)(n.strong,{children:"块"}),"，然后选择 ",(0,i.jsx)(n.strong,{children:"选择"}),"。"]}),`
`,(0,i.jsxs)(n.li,{children:["在 ",(0,i.jsx)(n.strong,{children:"选项 1"})," 下，在 ",(0,i.jsx)(n.strong,{children:"条件"})," 下添加条件，在 ",(0,i.jsx)(n.strong,{children:"动作"})," 下添加动作。"]}),`
`,(0,i.jsxs)(n.li,{children:["可选：要为该选项命名，请选择 ",(0,i.jsx)(n.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,i.jsx)(n.strong,{children:"重命名"}),"。"]}),`
`,(0,i.jsxs)(n.li,{children:["可选：要在 YAML 中编辑某个选项，请在该选项上选择 ",(0,i.jsx)(n.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,i.jsx)(n.strong,{children:"在 YAML 中编辑"}),"。"]}),`
`,(0,i.jsxs)(n.li,{children:["可选：要添加另一个选项，请选择 ",(0,i.jsx)(n.strong,{children:"添加选项"}),"。"]}),`
`,(0,i.jsxs)(n.li,{children:["可选：要添加在没有选项匹配时运行的动作，请选择 ",(0,i.jsx)(n.strong,{children:"添加默认动作"}),"。"]}),`
`,(0,i.jsxs)(n.li,{children:["选择 ",(0,i.jsx)(n.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(n.h3,{id:"用户界面中的选项",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户界面中的选项",children:"#"}),"用户界面中的选项"]}),`
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:(0,i.jsx)(n.code,{children:"条件"})}),"（必需）：该选项的",(0,i.jsx)(n.a,{href:"/home-assistant/conditions/index.html",children:"条件"}),"。如果所有条件都满足，则使用该选项。"]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:(0,i.jsx)(n.code,{children:"动作"})}),"（必需）：如果使用该选项，要运行的动作。"]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:(0,i.jsx)(n.code,{children:"默认动作"})}),"（可选）：如果没有选项匹配，要运行的动作。"]}),`
`]}),`
`,(0,i.jsxs)(n.h2,{id:"在-yaml-中使用此构建块",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此构建块",children:"#"}),"在 YAML 中使用此构建块"]}),`
`,(0,i.jsxs)(n.p,{children:["在 YAML 中，使用 ",(0,i.jsx)(n.code,{children:"choose"})," 和选项列表，每个选项都有 ",(0,i.jsx)(n.code,{children:"conditions"})," 和 ",(0,i.jsx)(n.code,{children:"sequence"}),"。可选地，添加一个 ",(0,i.jsx)(n.code,{children:"default"})," 序列。这类似于“if、else if、else”。此示例在早晨、白天和夜晚运行不同的脚本："]}),`
`,(0,i.jsxs)(n.details,{children:[`
`,(0,i.jsx)(n.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(n.code,{children:[(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: input_boolean.simulate"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"  mode: restart"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    - choose:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"        # IF morning"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"        - conditions:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"            - condition: template"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:'              value_template: "{{ now().hour < 9 }}"'})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"          sequence:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"            - action: script.sim_morning"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"        # ELIF day"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"        - conditions:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"            - condition: template"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:'              value_template: "{{ now().hour < 18 }}"'})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"          sequence:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"            - action: light.turn_off"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"              target:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"                entity_id: light.living_room"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"            - action: script.sim_day"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      # ELSE night"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      default:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"        - action: light.turn_off"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"          target:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"            entity_id: light.kitchen"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"        - delay:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:'            minutes: "{{ range(1, 11) | random }}"'})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"        - action: light.turn_off"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"          target:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"            entity_id: all"})})]})})}),`
`]}),`
`,(0,i.jsxs)(n.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:(0,i.jsx)(n.code,{children:"choose"})}),"（",(0,i.jsx)(n.code,{children:"list"}),"，必需）：如果使用该选项，要运行的动作。"]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:(0,i.jsx)(n.code,{children:"default"})}),"（",(0,i.jsx)(n.code,{children:"list"}),"，可选）：如果没有选项匹配，要运行的动作。"]}),`
`]}),`
`,(0,i.jsxs)(n.h2,{id:"注意事项",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#注意事项",children:"#"}),"注意事项"]}),`
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsx)(n.li,{children:"只有第一个条件得到满足的选项会运行，即使后续选项的条件也得到满足。"}),`
`,(0,i.jsxs)(n.li,{children:["要检查多个彼此不依赖的事项，请为每个事项分别使用一个 ",(0,i.jsx)(n.strong,{children:"选择"}),"，一个接一个地使用。有关示例，请参阅",(0,i.jsx)(n.a,{href:"#automation-turn-on-lights-in-rooms-that-are-in-use",children:"自动化：打开有人使用的房间的灯光"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(n.h2,{id:"示例",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsxs)(n.h3,{id:"自动化根据家庭模式运行不同的脚本",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化根据家庭模式运行不同的脚本",children:"#"}),"自动化：根据家庭模式运行不同的脚本"]}),`
`,(0,i.jsxs)(n.p,{children:["当家庭模式发生变化时，此自动化会根据新模式运行不同的脚本。条件使用",(0,i.jsx)(n.a,{href:"/home-assistant/conditions/template/index.html#shorthand-notation",children:"模板条件的简写形式"}),"。"]}),`
`,(0,i.jsxs)(n.details,{children:[`
`,(0,i.jsx)(n.summary,{children:"YAML 示例"}),`
`,(0,i.jsxs)(n.details,{children:[`
`,(0,i.jsx)(n.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(n.code,{children:[(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: input_select.home_mode"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    - choose:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"        - conditions: >"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"            {{ trigger.to_state.state == 'Home' and"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"               is_state('binary_sensor.all_clear', 'on') }}"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"          sequence:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"            - action: script.arrive_home"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"              data:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"                ok: true"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"        - conditions: >"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"            {{ trigger.to_state.state == 'Home' and"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"               is_state('binary_sensor.all_clear', 'off') }}"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"          sequence:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"            - action: script.turn_on"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"              target:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"                entity_id: script.flash_lights"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"            - action: script.arrive_home"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"              data:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"                ok: false"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"        - conditions: \"{{ trigger.to_state.state == 'Away' }}\""})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"          sequence:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"            - action: script.left_home"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.h3,{id:"自动化打开正在使用房间的灯光",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化打开正在使用房间的灯光",children:"#"}),"自动化：打开正在使用房间的灯光"]}),`
`,(0,i.jsxs)(n.p,{children:["当太阳高度降低时，此自动化会打开门廊和花园的灯。如果客厅的电视开着，房间里可能有人，因此它也会打开客厅的灯。工作室的电脑也是如此。这两个 ",(0,i.jsx)(n.strong,{children:"选择"})," 构建块彼此不依赖。"]}),`
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"触发器"}),`：数值状态跨过阈值
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"实体"}),"：太阳（",(0,i.jsx)(n.code,{children:"sun.sun"}),"）"]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"属性"}),"：仰角"]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"低于"}),"：",(0,i.jsx)(n.code,{children:"4"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"动作"}),`：打开灯光
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"目标"}),"：门廊灯（",(0,i.jsx)(n.code,{children:"light.porch"}),"）和花园灯（",(0,i.jsx)(n.code,{children:"light.garden"}),"）"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"动作"}),`：选择
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"选项 1"}),`：
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"条件"}),`：
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"条件"}),`：状态
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"实体"}),"：客厅电视（",(0,i.jsx)(n.code,{children:"binary_sensor.livingroom_tv"}),"）"]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"状态"}),"：开启"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"动作"}),`：
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"动作"}),`：打开灯光
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"目标"}),"：客厅灯（",(0,i.jsx)(n.code,{children:"light.livingroom"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"动作"}),`：选择
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"选项 1"}),`：
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"条件"}),`：
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"条件"}),`：状态
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"实体"}),"：工作室电脑（",(0,i.jsx)(n.code,{children:"binary_sensor.studio_pc"}),"）"]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"状态"}),"：开启"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"动作"}),`：
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"动作"}),`：打开灯光
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"目标"}),"：工作室灯（",(0,i.jsx)(n.code,{children:"light.studio"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.details,{children:[`
`,(0,i.jsx)(n.summary,{children:"YAML 示例"}),`
`,(0,i.jsxs)(n.details,{children:[`
`,(0,i.jsx)(n.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(n.code,{children:[(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn lights on when the sun gets dim and if some room is occupied"'})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sun.sun"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      attribute: elevation"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      below: 4"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    # This must always apply"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: light.turn_on"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"        brightness: 255"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"        color_temp_kelvin: 2732"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"          - light.porch"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"          - light.garden"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    # IF an entity is ON"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    - choose:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"        - conditions:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"            - condition: state"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"              entity_id: binary_sensor.livingroom_tv"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:'              state: "on"'})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"          sequence:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"            - action: light.turn_on"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"              data:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"                brightness: 255"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"                color_temp_kelvin: 2732"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"              target:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"                entity_id: light.livingroom"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    # IF another entity not related to the previous, is ON"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    - choose:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"        - conditions:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"            - condition: state"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"              entity_id: binary_sensor.studio_pc"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:'              state: "on"'})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"          sequence:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"            - action: light.turn_on"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"              data:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"                brightness: 255"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"                color_temp_kelvin: 2732"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"              target:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"                entity_id: light.studio"})})]})})}),`
`]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:n}={...l.R(),...s.components};return n?(0,i.jsx)(n,{...s,children:(0,i.jsx)(r,{...s})}):r(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fbuilding-blocks%2Fchoose.md"]={toc:[{id:"从用户界面使用此构建块",text:"从用户界面使用此构建块",depth:2},{id:"用户界面中的选项",text:"用户界面中的选项",depth:3},{id:"在-yaml-中使用此构建块",text:"在 YAML 中使用此构建块",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"注意事项",text:"注意事项",depth:2},{id:"示例",text:"示例",depth:2},{id:"自动化根据家庭模式运行不同的脚本",text:"自动化：根据家庭模式运行不同的脚本",depth:3},{id:"自动化打开正在使用房间的灯光",text:"自动化：打开正在使用房间的灯光",depth:3}],title:"选择",headingTitle:"选择",frontmatter:{title:"选择",building_block:"choose",category:"decisions",description:"运行条件得到满足的第一组动作。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_building_blocks:["if","condition"],search:!1},description:"运行条件得到满足的第一组动作。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},e.d(n,{},{default:a})}}]);