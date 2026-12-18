"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["8xq"],{TS(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"在哪里使用模板",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在哪里使用模板",children:"#"}),"在哪里使用模板"]}),`
`,(0,r.jsx)(e.p,{children:"了解了什么是模板之后，下一个问题通常是“我到底该把它放在哪里？”。当你编写带有实时传感器数值的通知、根据家中当前状态触发自动化，或者从多个实体构建仪表盘上的数字时，你就会用到模板。模板出现在 Home Assistant 的许多地方，本页将介绍最常见的几种场景，让你在遇到时能够认出它们。"}),`
`,(0,r.jsx)(e.p,{children:"你不需要把这些背下来。当你实际构建东西、需要记住哪个字段接受模板时，再回来查阅即可。"}),`
`,(0,r.jsxs)(e.h2,{id:"自动化和脚本动作",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化和脚本动作",children:"#"}),"自动化和脚本动作"]}),`
`,(0,r.jsx)(e.p,{children:"大多数动作都接受模板作为其数据值。你可以用它们来撰写消息、选择目标，或根据家中当前状态调整行为。"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  - alias: "Goodnight message"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - trigger: time"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        at: "23:00:00"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - action: notify.send_message"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: notify.my_device"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          message: >"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            Goodnight."})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            {{ states('sensor.front_door') | capitalize }} front door, and"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            {{ states.light | selectattr('state', 'eq', 'on') | list | count }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            lights still on."})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Goodnight. Closed front door, and 3 lights still on."'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"自动化条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化条件",children:"#"}),"自动化条件"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/conditions/template/index.html",children:"模板条件（Template condition）"}),"让自动化根据你能写出的任何测试来决定是否继续执行。模板最终需要得出 ",(0,r.jsx)(e.code,{children:"True"})," 或 ",(0,r.jsx)(e.code,{children:"False"}),"，只有答案为 ",(0,r.jsx)(e.code,{children:"True"})," 时自动化才会继续。"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: template"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      value_template: >"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        {{ states('sensor.outdoor_temperature') | float(0) < 5 }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "True (when the outdoor temperature is below 5°C)"'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"自动化触发器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化触发器",children:"#"}),"自动化触发器"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/triggers/template/index.html",children:"模板触发器（template trigger）"}),"在模板从假变为真时做出反应。这让你能够对没有任何单一实体能表示的条件做出响应。"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: template"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      value_template: >"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        {{"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          states('sensor.washing_machine_power') | float(0) < 5"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          and states('sensor.washing_machine_power') | float(0) > 0"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "True (fires when the washing machine power drops between 0 and 5 W)"'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"受限模板",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#受限模板",children:"#"}),"受限模板"]}),`
`,(0,r.jsxs)(e.p,{children:["少数字段只接受受限模板，例如 ",(0,r.jsx)(e.code,{children:"trigger_variables"})," 以及触发器和条件的 ",(0,r.jsx)(e.code,{children:"enabled"})," 选项。受限模板无法读取你家的状态或当前时间。关于受限模板可以使用的内容，以及哪些字段使用受限模板，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/templating/limited-templates/index.html",children:"受限模板"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"模板实体",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模板实体",children:"#"}),"模板实体"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/integrations/template/index.html",children:"Template 集成"}),"让你可以创建其值由其他实体计算得出的 实体。模板 传感器、二进制传感器、开关等完全由模板定义。"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  template:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - sensor:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        - name: "Lights on"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          state: >"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            {{ states.light | selectattr('state', 'eq', 'on') | list | count }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "5 (the sensor reports the number of lights currently on)"'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"通知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通知",children:"#"}),"通知"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/integrations/notify/index.html",children:"notify 动作"}),"接受用于标题、消息以及通常其他字段的模板。这是使用模板最常见的地方之一，因为它能把固定的通知变成个性化的、感知上下文的消息。"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  - action: notify.send_message"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: notify.my_device"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      title: "Door alert"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      message: >"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        {{ trigger.to_state.name }} was opened at"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        {{ now().strftime('%H:%M') }}."})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Front door was opened at 14:32."'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"rest-和命令行传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#rest-和命令行传感器",children:"#"}),"REST 和命令行传感器"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/integrations/rest/index.html",children:(0,r.jsx)(e.code,{children:"rest"})})," 和 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/command_line/index.html",children:(0,r.jsx)(e.code,{children:"command_line"})})," 传感器使用模板从它们收到的原始响应中提取值。这就是你把 JSON 回复或命令输出转换成可用的 传感器 的方式。"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  sensor:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - platform: rest"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      resource: https://api.example.com/weather"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      name: "Outside humidity"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      value_template: "{{ value_json.current.humidity }}"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      unit_of_measurement: "%"'})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "72 (extracted from the JSON field current.humidity)"'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"mqtt",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mqtt",children:"#"}),"MQTT"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/integrations/mqtt/index.html",children:"MQTT 集成"}),"接受用于主题、载荷和值提取的模板。传入的载荷通常是 JSON，因此模板会提取你需要的字段。"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  mqtt:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    sensor:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      - name: "Garden moisture"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        state_topic: "garden/sensor/moisture"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        value_template: "{{ value_json.moisture }}"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        unit_of_measurement: "%"'})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "45 (extracted from an MQTT payload like {\\"moisture\\": 45})"'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["MQTT 使用两种模板。",(0,r.jsx)(e.strong,{children:"值模板（value template）"}),"将传入的载荷转换为实体状态或属性。",(0,r.jsx)(e.strong,{children:"命令模板（command template）"}),"将动作转换为设备所期望的传出载荷。两者都可以使用常规的 ",(0,r.jsx)(e.code,{children:"value"})," 和 ",(0,r.jsx)(e.code,{children:"value_json"})," 变量，外加三个 MQTT 特有的额外变量："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"entity_id"}),"：模板所属的实体 ID。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"name"}),"：实体的友好名称。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"this"}),"：实体自身的状态对象（与你在模板实体中遇到的相同）。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/integrations/mqtt/index.html",children:"MQTT 集成文档"}),"中列出了每种模板类型适用的位置，以及每个实体上支持模板化的字段的完整列表。"]}),`
`,(0,r.jsxs)(e.h2,{id:"处理传入数据",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#处理传入数据",children:"#"}),"处理传入数据"]}),`
`,(0,r.jsxs)(e.p,{children:["上面的 REST、MQTT 和命令行示例使用了两个需要特别介绍的变量：",(0,r.jsx)(e.code,{children:"value"})," 和 ",(0,r.jsx)(e.code,{children:"value_json"}),"。凡是 Home Assistant 从外部来源获取数据并将其交给模板进行加工的地方，你都会遇到它们。"]}),`
`,(0,r.jsx)(e.p,{children:"当原始数据传入时，处理它的模板可以使用这些额外变量："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"value"})})," 以文本形式保存原始传入数据。它始终存在。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"value_json"})})," 保存解析为 JSON 的相同数据。只有当数据确实是有效的 JSON 时它才存在。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"因此，当 MQTT 载荷像这样到达时："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{ "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"state"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ON"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "temperature"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 21.9"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "humidity"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 54"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]})})})}),`
`,(0,r.jsx)(e.p,{children:"你可以使用点号表示法访问字段："}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Temperature: {{ value_json.temperature }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Humidity: {{ value_json.humidity }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  State: {{ value_json.state }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Temperature: 21.9"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Humidity: 54"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  State: ON"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"嵌套-json",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#嵌套-json",children:"#"}),"嵌套 JSON"]}),`
`,(0,r.jsx)(e.p,{children:"现实中的载荷通常具有嵌套结构。使用方括号来访问更深层的字段："}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set value_json = {"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    "sensor": {"type": "air", "id": "12345"},'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    "values": {"temp": 26.09, "hum": 56.73}'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  } %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Sensor ID: {{ value_json['sensor']['id'] }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Temperature: {{ value_json['values']['temp'] }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Sensor ID: 12345"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Temperature: 26.09"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["对于简单的字段名，你也可以使用点号，例如 ",(0,r.jsx)(e.code,{children:"value_json.sensor.id"}),"。当字段名包含点号无法处理的字符（如连字符或空格），或者它与字典的内置函数同名（如 ",(0,r.jsx)(e.code,{children:"values"}),"、",(0,r.jsx)(e.code,{children:"items"}),"、",(0,r.jsx)(e.code,{children:"keys"})," 或 ",(0,r.jsx)(e.code,{children:"get"}),"）时，请使用方括号。例如，",(0,r.jsx)(e.code,{children:"value_json.values"})," 返回的是函数而不是字段，因此模板输出为空。"]}),`
`,(0,r.jsxs)(e.h3,{id:"json-数组",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#json-数组",children:"#"}),"JSON 数组"]}),`
`,(0,r.jsx)(e.p,{children:"如果数据是一个列表，请使用方括号进行索引（从零开始）："}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  {% set value_json = {"primes": [2, 3, 5, 7, 11, 13]} %}'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  First prime: {{ value_json.primes[0] }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Third prime: {{ value_json.primes[2] }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  First prime: 2"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Third prime: 5"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"当数据不是-json-时",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#当数据不是-json-时",children:"#"}),"当数据不是 JSON 时"]}),`
`,(0,r.jsxs)(e.p,{children:["如果传入的数据是纯文本或数字（比如来自输出 ",(0,r.jsx)(e.code,{children:"42.5"})," 的命令行传感器），请直接使用 ",(0,r.jsx)(e.code,{children:"value"}),"："]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  {% set value = "42.5" %}'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ value | float(0) + 1 }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "43.5"'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["请记住：",(0,r.jsx)(e.code,{children:"value"})," 始终是文本，因此在做数学运算之前，请先用 ",(0,r.jsx)(e.code,{children:"| float(0)"})," 或 ",(0,r.jsx)(e.code,{children:"| int(0)"})," 进行转换。"]}),`
`,(0,r.jsxs)(e.h3,{id:"测试传入数据模板",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#测试传入数据模板",children:"#"}),"测试传入数据模板"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open template editor in your Home Assistant instance."})})," 并不知道真实传入载荷中 ",(0,r.jsx)(e.code,{children:"value_json"})," 或 ",(0,r.jsx)(e.code,{children:"value"})," 会是什么，因为那一刻并没有实时的载荷。要测试使用这些变量的模板，请在顶部用 ",(0,r.jsx)(e.code,{children:"{% set %}"})," 自行定义它们："]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  {% set value_json = {"name": "Outside",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'                       "data": {"temp": "24C", "hum": "35%"}} %}'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Humidity reading: {{ value_json.data.hum[:-1] }}%"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Humidity reading: 35%"'})]})]})})}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"这样你就可以在编辑器中调试出正确的模板，然后把完成的版本粘贴到你的 REST 传感器、MQTT 实体或命令行传感器中，而不需要真实设备发送数据。"}),`
`,(0,r.jsxs)(e.h2,{id:"仪表盘",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仪表盘",children:"#"}),"仪表盘"]}),`
`,(0,r.jsx)(e.p,{children:"大多数仪表盘卡片不渲染模板。有两个地方例外："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/dashboards/markdown/index.html",children:"Markdown 卡片"}),"。它的全部内容都是一个模板。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsxs)(e.a,{href:"/home-assistant/dashboards/conditional/index.html#template",children:[(0,r.jsx)(e.strong,{children:"Template"})," 可见性条件"]}),"。它根据模板来显示或隐藏卡片或徽章。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["要在任何其他卡片上显示计算出的值，请创建一个",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/template/index.html",children:"模板传感器"}),"，并将该传感器添加到卡片中。"]}),`
`,(0,r.jsxs)(e.h2,{id:"并非处处可用",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#并非处处可用",children:"#"}),"并非处处可用"]}),`
`,(0,r.jsx)(e.p,{children:"并非每个字段都接受模板。一般来说："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"自动化动作、条件、触发器和脚本中的文本、数字和列表通常可以模板化。"}),`
`,(0,r.jsx)(e.li,{children:"实体 ID 和结构性的 YAML 键通常不可以。"}),`
`,(0,r.jsxs)(e.li,{children:["在仪表盘上，只有 Markdown 卡片和 ",(0,r.jsx)(e.strong,{children:"Template"})," 可见性条件会渲染模板。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["如果某个模板没有被求值，它很可能位于不支持模板化的字段中。",(0,r.jsx)(e.a,{href:"/home-assistant/docs/templating/debugging/index.html",children:"调试模板"}),"页面有更多提示。"]}),`
`,(0,r.jsxs)(e.h2,{id:"下一步",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#下一步",children:"#"}),"下一步"]}),`
`,(0,r.jsx)(e.p,{children:"既然你已经知道模板用在哪里了，接下来学习如何编写它们："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["从",(0,r.jsx)(e.a,{href:"/home-assistant/docs/templating/syntax/index.html",children:"模板语法"}),"开始，了解基本构建块。"]}),`
`,(0,r.jsxs)(e.li,{children:["阅读 ",(0,r.jsx)(e.a,{href:"/home-assistant/docs/templating/yaml/index.html",children:"YAML 中的模板"}),"，了解让所有人都栽跟头的引号规则。"]}),`
`,(0,r.jsxs)(e.li,{children:["浏览",(0,r.jsx)(e.a,{href:"/home-assistant/docs/templating/patterns/index.html",children:"常见模板模式"}),"，获取可以直接套用的配方。"]}),`
`,(0,r.jsxs)(e.li,{children:["当某些东西不工作时，前往",(0,r.jsx)(e.a,{href:"/home-assistant/docs/templating/debugging/index.html",children:"调试模板"}),"。"]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(l,{...s})}):l(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Ftemplating%2Fwhere-to-use.md"]={toc:[{id:"自动化和脚本动作",text:"自动化和脚本动作",depth:2},{id:"自动化条件",text:"自动化条件",depth:2},{id:"自动化触发器",text:"自动化触发器",depth:2},{id:"受限模板",text:"受限模板",depth:2},{id:"模板实体",text:"模板实体",depth:2},{id:"通知",text:"通知",depth:2},{id:"rest-和命令行传感器",text:"REST 和命令行传感器",depth:2},{id:"mqtt",text:"MQTT",depth:2},{id:"处理传入数据",text:"处理传入数据",depth:2},{id:"嵌套-json",text:"嵌套 JSON",depth:3},{id:"json-数组",text:"JSON 数组",depth:3},{id:"当数据不是-json-时",text:"当数据不是 JSON 时",depth:3},{id:"测试传入数据模板",text:"测试传入数据模板",depth:3},{id:"仪表盘",text:"仪表盘",depth:2},{id:"并非处处可用",text:"并非处处可用",depth:2},{id:"下一步",text:"下一步",depth:2}],title:"在哪里使用模板",headingTitle:"在哪里使用模板",frontmatter:{title:"在哪里使用模板",description:"了解 Home Assistant 中可以使用模板的地方。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/template-functions/states/"},{title:'"`states` 函数"'},{docs:"/template-functions/from_json/"},{title:'"`from_json` 函数"'},{docs:"/docs/templating/yaml/"},{title:"YAML 中的模板"},{docs:"/integrations/template/"},{title:"Template 集成"},{docs:"/integrations/mqtt/"},{title:"MQTT 集成"}],search:!1},description:"了解 Home Assistant 中可以使用模板的地方。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:a})}}]);