"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["53v"],{q0D(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"environment-canada",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#environment-canada",children:"#"}),"Environment Canada"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Environment Canada"})," 集成 集成为加拿大地区提供来自",(0,n.jsx)(s.a,{href:"https://weather.gc.ca/index_e.html",rel:"noopener noreferrer",target:"_blank",children:"加拿大环境与气候变化部"}),"的气象数据。"]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Environment Canada service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=environment_canada",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[`在右下角，选择
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=environment_canada",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Environment Canada"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"位置选择",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#位置选择",children:"#"}),"位置选择"]}),`
`,(0,n.jsx)(s.p,{children:"使用以下任一方式选择您的天气位置："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"站点选择器：从所有 Environment Canada 气象站的下拉列表中选择一个站点位置。"}),`
`,(0,n.jsx)(s.li,{children:"坐标：提供纬度和经度以自动查找最近的站点（默认为您的 Home Assistant 位置）。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"实体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体",children:"#"}),"实体"]}),`
`,(0,n.jsx)(s.p,{children:"该集成将创建下面列出的实体。"}),`
`,(0,n.jsxs)(s.h3,{id:"天气",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#天气",children:"#"}),"天气"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"当前状况、每日预报和每小时预报"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"雷达地图摄像头",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#雷达地图摄像头",children:"#"}),"雷达地图（摄像头）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"过去 3 小时的雷达图像循环。"}),`
`,(0,n.jsxs)(s.li,{children:["此实体",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"，可以在条目的设置对话框中启用。"]}),`
`,(0,n.jsxs)(s.li,{children:["雷达显示设置可以通过集成选项进行自定义。请参阅下方的",(0,n.jsx)(s.a,{href:"#radar-camera-options",children:"雷达摄像头选项"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsxs)(s.h4,{id:"状况和预报",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状况和预报",children:"#"}),"状况和预报"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"当前状况"}),`
`,(0,n.jsx)(s.li,{children:"预报摘要"}),`
`,(0,n.jsxs)(s.li,{children:["当前状况的",(0,n.jsx)(s.a,{href:"https://dd.weather.gc.ca/today/citypage_weather/docs/Current_Conditions_Icons-Icones_conditions_actuelles.pdf",rel:"noopener noreferrer",target:"_blank",children:"图标代码"})]}),`
`,(0,n.jsx)(s.li,{children:"气压"}),`
`,(0,n.jsx)(s.li,{children:"气压趋势"}),`
`,(0,n.jsx)(s.li,{children:"湿度"}),`
`,(0,n.jsx)(s.li,{children:"能见度"}),`
`,(0,n.jsx)(s.li,{children:"紫外线指数"}),`
`,(0,n.jsx)(s.li,{children:"空气质量健康指数（AQHI）"}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"温度",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#温度",children:"#"}),"温度"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"温度"}),`
`,(0,n.jsx)(s.li,{children:"预报最高温度"}),`
`,(0,n.jsx)(s.li,{children:"预报最低温度"}),`
`,(0,n.jsx)(s.li,{children:"露点"}),`
`,(0,n.jsx)(s.li,{children:"风寒指数（仅在温度低于 0ºC 时）"}),`
`,(0,n.jsx)(s.li,{children:"湿热指数（Humidex，仅在温度高于 19ºC 时）"}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"风",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风",children:"#"}),"风"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"风速"}),`
`,(0,n.jsx)(s.li,{children:"阵风"}),`
`,(0,n.jsx)(s.li,{children:"风向"}),`
`,(0,n.jsx)(s.li,{children:"风的方位角"}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"降水",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#降水",children:"#"}),"降水"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"降水概率"}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"警报",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#警报",children:"#"}),"警报"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"警告（Warnings）"}),`
`,(0,n.jsx)(s.li,{children:"监视（Watches）"}),`
`,(0,n.jsx)(s.li,{children:"咨询（Advisories）"}),`
`,(0,n.jsx)(s.li,{children:"声明（Statements）"}),`
`,(0,n.jsx)(s.li,{children:"结束（Endings）"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"警报传感器使用当前警报的数量作为其状态，并带有一个包含每条警报标题的属性。"}),`
`,(0,n.jsxs)(s.h2,{id:"雷达摄像头选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#雷达摄像头选项",children:"#"}),"雷达摄像头选项"]}),`
`,(0,n.jsx)(s.p,{children:"您可以自定义雷达显示设置，这些设置分为四个部分。"}),`
`,(0,n.jsxs)(s.h3,{id:"地图",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#地图",children:"#"}),"地图"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"地图半径"}),"：雷达地图的半径（以公里为单位），范围为 10 到 2,000 公里（默认：200 公里）。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"雷达",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#雷达",children:"#"}),"雷达"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"雷达类型"}),"：要显示的雷达图层：",(0,n.jsx)(s.strong,{children:"雨"}),"、",(0,n.jsx)(s.strong,{children:"雪"}),"或",(0,n.jsx)(s.strong,{children:"降水类型"}),"（显示降水类型的复合图层）。默认为",(0,n.jsx)(s.strong,{children:"降水类型"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"色标"}),"：",(0,n.jsx)(s.strong,{children:"雨"}),"和",(0,n.jsx)(s.strong,{children:"雪"}),"雷达图像中的颜色数量，可以是 ",(0,n.jsx)(s.strong,{children:"8 色"}),"或 ",(0,n.jsx)(s.strong,{children:"14 色"}),"（默认：",(0,n.jsx)(s.strong,{children:"14 色"}),"）。此设置不适用于",(0,n.jsx)(s.strong,{children:"降水类型"}),"雷达类型，后者始终使用自己的色标。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"雷达不透明度"}),"：雷达叠加层的不透明度，范围为 0 到 100（默认：65）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"显示图例"}),"：是否在雷达图像上显示颜色图例（默认：关闭）。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"时间",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#时间",children:"#"}),"时间"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"过去分钟数"}),"：雷达动画回溯的时间长度（以分钟为单位），范围为 0 到 180（默认：0，即使用 Environment Canada 提供的全部可用历史记录）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"未来分钟数"}),"：使用 Environment Canada 的短期预报（临近预报）数据将雷达循环延伸到当前时间之后，以分钟为单位，范围为 0 到 72（默认：0，无外推帧）。此设置仅适用于",(0,n.jsx)(s.strong,{children:"雨"}),"和",(0,n.jsx)(s.strong,{children:"雪"}),"雷达类型；对",(0,n.jsx)(s.strong,{children:"降水类型"}),"无效。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"显示时间戳"}),"：是否在雷达图像上显示时间戳（默认：开启）。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"图像",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#图像",children:"#"}),"图像"]}),`
`,(0,n.jsx)(s.p,{children:"此部分默认折叠。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"平滑雷达图像"}),"：是否平滑雷达图像而不是保留其像素化效果。开启此选项会使用更多带宽（默认：关闭）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"循环帧率"}),"：雷达动画的帧率，范围为每秒 1 到 30 帧（FPS）（默认：5 FPS）。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"配置雷达摄像头显示",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置雷达摄像头显示",children:"#"}),"配置雷达摄像头显示"]}),`
`,(0,n.jsx)(s.p,{children:"要配置雷达摄像头显示："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Environment Canada"})," 集成。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Configure"}),"（齿轮图标）。"]}),`
`,(0,n.jsx)(s.li,{children:"更改您想要的选项。"}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Submit"}),"。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"更改这些设置会重新加载集成，因此新的雷达设置会立即生效。在重新加载期间，雷达摄像头实体会短暂不可用。"}),`
`,(0,n.jsxs)(s.h2,{id:"解决问题",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决问题",children:"#"}),"解决问题"]}),`
`,(0,n.jsx)(s.p,{children:"Environment Canada 服务非常稳定，并提供高质量的数据。在提交问题报告或在论坛发帖之前，您可以采取以下一些步骤。"}),`
`,(0,n.jsxs)(s.h3,{id:"服务中断",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#服务中断",children:"#"}),"服务中断"]}),`
`,(0,n.jsx)(s.p,{children:"虽然不常见，但 Environment Canada 服务曾出现过一些中断和不稳定的情况。如果您在日志中看到类似下面的错误消息，这极不可能是此集成的问题，而很可能是 Environment Canada 服务的问题。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,n.jsx)(s.code,{children:(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"2022-10-05 12:25:08.619 ERROR (MainThread) [homeassistant.components.environment_canada] Timeout fetching environment_canada weather data"})})})})}),`
`,(0,n.jsxs)(s.p,{children:["首先应该检查该服务是否存在已知问题。在 ",(0,n.jsx)(s.a,{href:"https://comm.collab.science.gc.ca/mailman3/hyperkitty/list/dd_info@comm.collab.science.gc.ca/",rel:"noopener noreferrer",target:"_blank",children:"Environment Canada 邮件列表"}),"上查找最近的消息（",(0,n.jsx)(s.a,{href:"https://comm.collab.science.gc.ca/mailman3/hyperkitty/list/dd_info@comm.collab.science.gc.ca/thread/QJHBU7C5MWICGFHETGQ5752MUWR6OZ6G/",rel:"noopener noreferrer",target:"_blank",children:"示例消息"}),"）。下一步是在论坛上发帖。答案通常已经有人知道了。"]}),`
`,(0,n.jsxs)(s.h3,{id:"传感器-unavailable-或-unknown",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器-unavailable-或-unknown",children:"#"}),"传感器 ",(0,n.jsx)(s.code,{children:"unavailable"})," 或 ",(0,n.jsx)(s.code,{children:"unknown"})]}),`
`,(0,n.jsxs)(s.p,{children:["并非所有气象站都提供完整的天气/传感器数据集。此集成获取的数据可以在",(0,n.jsx)(s.a,{href:"https://dd.weather.gc.ca/today/citypage_weather/",rel:"noopener noreferrer",target:"_blank",children:"这里"}),"找到。浏览您所在站点的 XML 数据将帮助您了解哪些数据（不）可用。"]}),`
`,(0,n.jsxs)(s.h2,{id:"模板传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模板传感器",children:"#"}),"模板传感器"]}),`
`,(0,n.jsxs)(s.p,{children:["下面的配置片段添加了",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/template/index.html",children:"模板传感器"}),"。更多示例请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/weather/index.html",children:"天气集成"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["将 ",(0,n.jsx)(s.code,{children:"NAME"})," 替换为您配置中使用的天气实体。"]}),`
`,(0,n.jsxs)(s.h3,{id:"体感温度",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#体感温度",children:"#"}),"体感温度"]}),`
`,(0,n.jsx)(s.p,{children:"一个考虑了湿热指数或风寒指数的传感器，用于表示温度的体感。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"sensor"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Feels Like"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      device_class"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" temperature"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      unit_of_measurement"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "°C"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      state"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        {% if not is_state('sensor.NAME_humidex', 'unknown') %}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ states('sensor.NAME_humidex') }}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        {% elif not is_state('sensor.NAME_wind_chill', 'unknown') %}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ states('sensor.NAME_wind_chill') }}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        {% else %}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ states('sensor.NAME_temperature') | round(0) }}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        {% endif %}"})})]})})}),`
`,(0,n.jsxs)(s.h3,{id:"附加预报数据",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#附加预报数据",children:"#"}),"附加预报数据"]}),`
`,(0,n.jsx)(s.p,{children:"下面的配置片段添加了一个模板传感器，其中包含作为属性的当前预报信息以及当天的预报文本摘要。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time_pattern"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      hours"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/4"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" homeassistant"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" start"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event_template_reloaded"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" environment_canada.get_forecasts"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" weather.NAME"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      response_variable"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" forecasts"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  sensor"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Weather Forecast Daily"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      unique_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" weather_forecast_daily"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      state"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{ states('weather.NAME') }}\""})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      attributes"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        daily"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{ forecasts['weather.NAME']['daily_forecast'] }}\""})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        hourly"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{ forecasts['weather.NAME']['hourly_forecast'] }}\""})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        summary"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{ forecasts['weather.NAME']['daily_forecast'][0]['text_summary'] }}\""})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        temperature_unit"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{ state_attr('weather.NAME', 'temperature_unit') }}\""})]})]})})}),`
`,(0,n.jsxs)(s.h3,{id:"警报-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#警报-1",children:"#"}),"警报"]}),`
`,(0,n.jsxs)(s.p,{children:["要在一个包含所有警报数据的传感器中获取警报，请使用以下配置，并将 ",(0,n.jsx)(s.code,{children:"CONFIG_ENTRY_ID"})," 替换为实际的 ",(0,n.jsx)(s.code,{children:"config_entry_id"}),"。注意，这会每分钟更新一次传感器，请根据您的需要进行调整。Environment Canada 集成每 5 分钟更新一次预报数据，其中包括警报。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time_pattern"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      minutes"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/1"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" homeassistant"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" start"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event_template_reloaded"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" environment_canada.get_alerts"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        config_entry_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "CONFIG_ENTRY_ID"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      response_variable"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" alerts"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  sensor"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Medicine Hat Alert Data"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      unique_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "CONFIG_ENTRY_ID"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      state"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{ alerts.values() | map('length') | sum }}\""})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      attributes"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        alerts"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ alerts }}"'})]})]})})}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fenvironment_canada.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"位置选择",text:"位置选择",depth:2},{id:"实体",text:"实体",depth:2},{id:"天气",text:"天气",depth:3},{id:"雷达地图摄像头",text:"雷达地图（摄像头）",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"状况和预报",text:"状况和预报",depth:4},{id:"温度",text:"温度",depth:4},{id:"风",text:"风",depth:4},{id:"降水",text:"降水",depth:4},{id:"警报",text:"警报",depth:4},{id:"雷达摄像头选项",text:"雷达摄像头选项",depth:2},{id:"地图",text:"地图",depth:3},{id:"雷达",text:"雷达",depth:3},{id:"时间",text:"时间",depth:3},{id:"图像",text:"图像",depth:3},{id:"配置雷达摄像头显示",text:"配置雷达摄像头显示",depth:3},{id:"解决问题",text:"解决问题",depth:2},{id:"服务中断",text:"服务中断",depth:3},{id:"传感器-unavailable-或-unknown",text:"传感器 `unavailable` 或 `unknown`",depth:3},{id:"模板传感器",text:"模板传感器",depth:2},{id:"体感温度",text:"体感温度",depth:3},{id:"附加预报数据",text:"附加预报数据",depth:3},{id:"警报-1",text:"警报",depth:3},{id:"动作列表",text:"动作列表",depth:2}],title:"Environment Canada",headingTitle:"Environment Canada",frontmatter:{title:"Environment Canada",ha_release:.95,ha_domain:"environment_canada",ha_integration_type:"service",ha_category:["Forecasts","Public warnings"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@gwww","@michaeldavie"],ha_platforms:["camera","diagnostics","sensor","weather"],description:"来自加拿大环境部的天气数据。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"来自加拿大环境部的天气数据。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);