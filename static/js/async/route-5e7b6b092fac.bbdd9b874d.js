"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["2xn"],{UPn(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"forecastsolar",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#forecastsolar",children:"#"}),"Forecast.Solar"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Forecast.Solar"})," 集成 集成使用 ",(0,n.jsx)(e.a,{href:"https://forecast.solar/",rel:"noopener noreferrer",target:"_blank",children:"Forecast.Solar"})," 服务来估算您的太阳能电池板将产生多少能量。该预测结合了电池板的位置、朝向和大小，以及历史平均值和天气数据，因此您可以提前规划，并尽可能高效地利用自己的太阳能。"]}),`
`,(0,n.jsx)(e.p,{children:"例如，您可以使用预测来判断未来一小时内产生的太阳能是否足够运行洗衣机，或者明天是否用太阳能而不是夜间从电网为电动汽车充电。"}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.p,{children:["Forecast.Solar 使用来自 ",(0,n.jsx)(e.a,{href:"https://re.jrc.ec.europa.eu/pvg_tools/en/tools.html",rel:"noopener noreferrer",target:"_blank",children:"EU Photovoltaic Geographical Information System"})," 的数据，该系统几乎覆盖全世界。您的电池板必须位于此工具覆盖的位置。"]}),`
`,(0,n.jsx)(e.p,{children:"要创建预测，该集成需要有关您太阳能装置的一些详细信息："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"位置"}),"：电池板的纬度和经度。您可以输入固定坐标，或跟随您的 Home Assistant 家庭位置。跟随家庭位置可以在您的家移动时保持预测最新，例如，安装在露营车、房车或船上的电池板。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"倾角（Declination）"}),"：电池板的倾斜角度。值为 ",(0,n.jsx)(e.code,{children:"0"})," 表示电池板平放，正朝上方；",(0,n.jsx)(e.code,{children:"90"})," 表示完全竖立。您可以输入固定倾角，或选择一个报告该值的传感器。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"方位角（Azimuth）"}),"：电池板朝向的罗盘方向，采用 360 度刻度。",(0,n.jsx)(e.code,{children:"0"})," 为北，",(0,n.jsx)(e.code,{children:"90"})," 为东，",(0,n.jsx)(e.code,{children:"180"})," 为南，",(0,n.jsx)(e.code,{children:"270"})," 为西。您可以输入固定方向，或选择一个报告该值的传感器，例如罗盘。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"总峰值功率（Watt peak）"}),"：所有电池板的最大功率总和，单位为瓦峰值（Watt peak）。将组内每块电池板的峰值功率相加即可得到此值。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Forecast.Solar service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=forecast_solar",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`在右下角，选择
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=forecast_solar",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Forecast.Solar"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"设置分为两个步骤。在第一步中，您选择位置和电池板角度的来源："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Location"})}),"：位置的来源。选择 ",(0,n.jsx)(e.strong,{children:"Enter fixed coordinates"})," 以输入电池板的纬度和经度。即使您的 Home Assistant 家庭位置发生变化，预测仍会继续使用这些坐标。选择 ",(0,n.jsx)(e.strong,{children:"Follow the Home Assistant location, for homes that move such as campers or boats"})," 以使用您的家庭位置并在其变化时跟随变化。您无需输入任何坐标。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Declination"})}),"：倾角的来源。选择 ",(0,n.jsx)(e.strong,{children:"Enter a fixed tilt"})," 或 ",(0,n.jsx)(e.strong,{children:"Read the tilt from a sensor"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Azimuth"})}),"：方向的来源。选择 ",(0,n.jsx)(e.strong,{children:"Enter a fixed direction"})," 或 ",(0,n.jsx)(e.strong,{children:"Read the direction from a sensor, such as a compass"}),"。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"第二步只询问您在第一步中选择的内容。对于每个角度，您要么输入固定值，要么选择传感器，绝不能两者兼有。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Location"})}),"：太阳能电池板的位置。仅当您选择了 ",(0,n.jsx)(e.strong,{children:"Enter fixed coordinates"})," 时才会询问。已预填您的 Home Assistant 家庭位置。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Declination (0 = Horizontal, 90 = Vertical)"})}),"：电池板的倾角（度），从 0（平放）到 90（竖立）。仅当您选择了 ",(0,n.jsx)(e.strong,{children:"Enter a fixed tilt"})," 时才会询问。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Declination sensor"})}),"：报告电池板倾角的传感器。仅当您选择了 ",(0,n.jsx)(e.strong,{children:"Read the tilt from a sensor"})," 时才会询问。传感器必须报告 0 到 90 之间的值。该值按度数读取。不会检查传感器的单位。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Azimuth (360 degrees, 0 = North, 90 = East, 180 = South, 270 = West)"})}),"：电池板在 360 度刻度上的朝向。仅当您选择了 ",(0,n.jsx)(e.strong,{children:"Enter a fixed direction"})," 时才会询问。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Azimuth sensor"})}),"：报告电池板朝向的传感器。仅当您选择了 ",(0,n.jsx)(e.strong,{children:"Read the direction from a sensor, such as a compass"})," 时才会询问。传感器可以报告 0 到 360 或 -180 到 180 之间的值，两者均可接受。该值按度数读取。不会检查传感器的单位。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Total Watt peak power of your solar modules"})}),"：此组中所有电池板的最大功率总和，单位为瓦峰值（Watt peak）。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"当您选择传感器时，表单会检查其当前状态："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["如果传感器不存在，则不会被接受，表单会显示 ",(0,n.jsx)(e.strong,{children:"The selected sensor doesn't exist."})]}),`
`,(0,n.jsx)(e.li,{children:"如果状态不是数字或超出范围，则不会被接受。"}),`
`,(0,n.jsxs)(e.li,{children:["处于 ",(0,n.jsx)(e.code,{children:"unavailable"})," 或 ",(0,n.jsx)(e.code,{children:"unknown"})," 状态的传感器会被接受。"]}),`
`,(0,n.jsx)(e.li,{children:"尚无状态的传感器只有在 Home Assistant 已知晓它时才会被接受，例如，当其集成尚未加载完成时。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"当您重新配置一个平面（plane）时，不会再次检查它已使用的传感器。短暂不可用的传感器不会阻止您更改其他设置。"}),`
`,(0,n.jsx)(e.p,{children:"如果您重命名传感器的实体 ID，该平面会自动继续使用它。"}),`
`,(0,n.jsxs)(e.h3,{id:"更改位置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改位置",children:"#"}),"更改位置"]}),`
`,(0,n.jsx)(e.p,{children:"重新配置集成只会更改位置。要更改位置："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择 ",(0,n.jsx)(e.strong,{children:"Forecast.Solar"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Reconfigure"}),"。您当前的选择已被选中。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择以下选项之一，然后选择 ",(0,n.jsx)(e.strong,{children:"Submit"}),`：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Follow the Home Assistant location, for homes that move such as campers or boats"}),"：立即生效。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Enter fixed coordinates"}),"：显示纬度和经度，已预填当前坐标或您的 Home Assistant 家庭位置，以便您进行更改。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["要更改平面的角度或功率，请改为重新配置该平面。请参阅",(0,n.jsx)(e.a,{href:"#reconfiguring-a-plane",children:"重新配置平面"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"配置选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,n.jsxs)(e.p,{children:["设置完成后，您可以微调预测。转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择 ",(0,n.jsx)(e.strong,{children:"Forecast.Solar"})," 集成，然后选择齿轮图标 [mdi:cog-outline]（",(0,n.jsx)(e.strong,{children:"Configure"}),"）。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"API key"})}),"：您的 Forecast.Solar 账户的 API 密钥。只有需要更频繁的更新或多个平面时才需要账户。请参阅",(0,n.jsx)(e.a,{href:"#using-a-forecastsolar-account",children:"使用 Forecast.Solar 账户"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Damping factor (morning)"})}),"：使用 ",(0,n.jsx)(e.code,{children:"0"})," 到 ",(0,n.jsx)(e.code,{children:"1"})," 之间的值降低早晨的预测。请参阅",(0,n.jsx)(e.a,{href:"#tweaking-the-estimations",children:"调整估算值"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Damping factor (evening)"})}),"：使用 ",(0,n.jsx)(e.code,{children:"0"})," 到 ",(0,n.jsx)(e.code,{children:"1"})," 之间的值降低傍晚的预测。请参阅",(0,n.jsx)(e.a,{href:"#tweaking-the-estimations",children:"调整估算值"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Inverter size (Watt)"})}),"：逆变器的最大功率。请参阅",(0,n.jsx)(e.a,{href:"#tweaking-the-estimations",children:"调整估算值"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"添加多个平面",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加多个平面",children:"#"}),"添加多个平面"]}),`
`,(0,n.jsx)(e.p,{children:"平面（plane）是一组共享相同朝向的电池板。如果您的装置中有朝向不同方向的电池板，例如东西向屋顶，您可以在同一集成中将每个朝向添加为单独的平面。"}),`
`,(0,n.jsxs)(e.p,{children:["添加多个平面需要付费的 Forecast.Solar 账户。请参阅",(0,n.jsx)(e.a,{href:"#using-a-forecastsolar-account",children:"使用 Forecast.Solar 账户"}),"。您最多可以配置四个平面，集成会将它们的数据合并为一组传感器，如果您设置了逆变器大小，还会将其考虑在内。"]}),`
`,(0,n.jsxs)(e.p,{children:["添加平面使用与设置相同的两个步骤，但没有 ",(0,n.jsx)(e.strong,{children:"Location"})," 选择。当平面使用传感器时，其标题会显示传感器的实体 ID，例如 ",(0,n.jsx)(e.code,{children:"30° / sensor.roof_azimuth / 5100W"}),"。如果您重命名传感器的实体 ID，标题会随之更新。如果您为平面指定了自己的标题，则会保留该标题。"]}),`
`,(0,n.jsx)(e.p,{children:"要添加平面："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择 ",(0,n.jsx)(e.strong,{children:"Forecast.Solar"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Add plane"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"重新配置平面",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置平面",children:"#"}),"重新配置平面"]}),`
`,(0,n.jsxs)(e.p,{children:["重新配置平面同样使用相同的两个步骤，但没有 ",(0,n.jsx)(e.strong,{children:"Location"})," 选择。它会以该平面当前的选择和当前填入的值开始。这也是您在固定值和传感器之间切换角度的方式。"]}),`
`,(0,n.jsx)(e.p,{children:"要重新配置平面："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择 ",(0,n.jsx)(e.strong,{children:"Forecast.Solar"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在平面旁边，选择三个点 [mdi:dots-vertical] 菜单，然后选择 ",(0,n.jsx)(e.strong,{children:"Reconfigure"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"使用-forecastsolar-账户",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-forecastsolar-账户",children:"#"}),"使用 Forecast.Solar 账户"]}),`
`,(0,n.jsxs)(e.p,{children:["您可以免费使用公开的 ",(0,n.jsx)(e.a,{href:"https://forecast.solar/",rel:"noopener noreferrer",target:"_blank",children:"Forecast.Solar"})," 服务，但数据分辨率较低，预测更新频率较低，并且只能配置一个平面。"]}),`
`,(0,n.jsxs)(e.p,{children:["如果您希望更频繁的更新或想添加多个平面，可以",(0,n.jsx)(e.a,{href:"https://doc.forecast.solar/doku.php?id=account_models#compare_plans",rel:"noopener noreferrer",target:"_blank",children:"注册他们的付费方案之一"}),"。Personal Plus 及以上级别允许您配置最多四个平面。"]}),`
`,(0,n.jsxs)(e.p,{children:["要使用您的账户，请在集成的配置选项中添加 API 密钥，如",(0,n.jsx)(e.a,{href:"#configuration-options",children:"配置选项"}),"中所述。"]}),`
`,(0,n.jsxs)(e.h2,{id:"调整估算值",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#调整估算值",children:"#"}),"调整估算值"]}),`
`,(0,n.jsx)(e.p,{children:"预测永远不会与电池板的实际产出完全一致，因为它基于天气和历史数据，而不是您实际产生的电力。尽管如此，您可以通过以下几种方式使其更符合您的实际情况："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["如果电池板的实际朝向与您最初输入的略有不同，请微调 ",(0,n.jsx)(e.strong,{children:"Azimuth"})," 和 ",(0,n.jsx)(e.strong,{children:"Declination"}),"，或者为其中任一项选择传感器，以便跟随移动或可调节的支架。要更改这些设置，请",(0,n.jsx)(e.a,{href:"#reconfiguring-a-plane",children:"重新配置平面"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果您的电池板在一天中的早晚时段会受到一些遮挡，请为早晨和傍晚设置 ",(0,n.jsx)(e.code,{children:"0"})," 到 ",(0,n.jsx)(e.code,{children:"1"})," 之间的阻尼系数。值为 ",(0,n.jsx)(e.code,{children:"0"})," 表示不应用阻尼；值越高，预测降低越多。例如，如果树木在早晨遮挡您的电池板而在傍晚不会，请将早晨阻尼系数设置为大于 ",(0,n.jsx)(e.code,{children:"0"}),"，并将傍晚阻尼系数保持为 ",(0,n.jsx)(e.code,{children:"0"}),"。通过将预测与实际产出进行比较，随时间调整该值。"]}),`
`,(0,n.jsx)(e.li,{children:"如果您的逆变器可提供的功率低于电池板的总产出，请设置逆变器大小，这样预测就不会超出逆变器所能处理的范围。"}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["您可以随时在",(0,n.jsx)(e.a,{href:"#configuration-options",children:"配置选项"}),"下更改阻尼系数和逆变器大小。有关阻尼的更多背景信息，请参阅 ",(0,n.jsx)(e.a,{href:"https://doc.forecast.solar/damping",rel:"noopener noreferrer",target:"_blank",children:"Forecast.Solar 阻尼文档"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"支持的功能",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsx)(e.p,{children:"该集成提供传感器，您可以在仪表盘上显示它们或在自动化中使用它们。"}),`
`,(0,n.jsx)(e.p,{children:"以下传感器默认启用："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Estimated energy production - today"}),"：今天的预计总产量，单位为 kWh。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Estimated energy production - remaining today"}),"：今天剩余的预计产量，单位为 kWh。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Estimated energy production - tomorrow"}),"：明天的预计总产量，单位为 kWh。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Estimated energy production - this hour"}),"：当前小时的预计产量，单位为 kWh。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Estimated energy production - next hour"}),"：下一小时的预计产量，单位为 kWh。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Estimated power production - now"}),"：当前正在产生的预计功率，单位为瓦特。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Highest power peak time - today"}),"：今天预计最高功率峰值的时间。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Highest power peak time - tomorrow"}),"：明天预计最高功率峰值的时间。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["以下传感器",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。如果您想使用它们，请在用户界面中启用："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Estimated power production - in 1 hour"}),"：一小时后的预计功率产量，单位为瓦特。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Estimated power production - in 12 hours"}),"：十二小时后的预计功率产量，单位为瓦特。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Estimated power production - in 24 hours"}),"：二十四小时后的预计功率产量，单位为瓦特。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"在能源仪表盘中使用预测",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在能源仪表盘中使用预测",children:"#"}),"在能源仪表盘中使用预测"]}),`
`,(0,n.jsxs)(e.p,{children:["如果您在",(0,n.jsx)(e.a,{href:"/home-assistant/docs/energy/solar-panels/index.html",children:"能源仪表盘"}),"中跟踪您的太阳能电池板，可以将它们与 Forecast.Solar 配对。太阳能产量图表随后会显示预测产量以及电池板的实际发电量，让您一目了然地看到当天的实际表现是否符合预测。"]}),`
`,(0,n.jsx)(e.p,{children:"要添加预测："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_energy/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_energy.svg",alt:"Open Settings > Dashboards > Energy in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"Solar panels"})," 下，选择您的太阳能产量条目。如果您尚未设置，请先参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/energy/solar-panels/index.html",children:"集成您的太阳能电池板"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"Solar production forecast"})," 下，选择 ",(0,n.jsx)(e.strong,{children:"Forecast.Solar"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"能源仪表盘现在会将预期产量叠加在您的太阳能图表上。"}),`
`,(0,n.jsxs)(e.h2,{id:"动作列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,n.jsxs)(e.h3,{id:"自动化对明天的高太阳能预测采取行动",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化对明天的高太阳能预测采取行动",children:"#"}),"自动化：对明天的高太阳能预测采取行动"]}),`
`,(0,n.jsx)(e.p,{children:"此示例在明天的预计能量产量超过 10 kWh 时发送通知。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "High solar forecast tomorrow"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" numeric_state"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.energy_production_tomorrow"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    above"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 10"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.send_message"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.my_device"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "More than 10 kWh of solar production is forecast for tomorrow."'})]})]})})}),`
`,(0,n.jsxs)(e.h3,{id:"自动化在太阳能产量峰值时采取行动",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化在太阳能产量峰值时采取行动",children:"#"}),"自动化：在太阳能产量峰值时采取行动"]}),`
`,(0,n.jsx)(e.p,{children:"此示例在今天预测的最高功率峰值时间发送通知。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Forecast.Solar production peak"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    at"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.power_highest_peak_time_today"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.send_message"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.my_device"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "The forecast solar production peak has started."'})]})]})})}),`
`,(0,n.jsxs)(e.h2,{id:"数据更新",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(e.p,{children:"预测的 轮询 频率取决于您的 Forecast.Solar 账户："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"免费账户每小时更新一次。"}),`
`,(0,n.jsx)(e.li,{children:"带有 API 密钥的账户每 30 分钟更新一次。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"由于 Forecast.Solar 限制了请求预测的频率，集成会在每次计划更新时读取您的倾角和方位角传感器，而不是在它们变化的那一刻。"}),`
`,(0,n.jsx)(e.p,{children:"当集成跟随您的 Home Assistant 家庭位置时，该位置的更改会立即刷新预测。为了不超出 Forecast.Solar 的速率限制，不断变化的位置（例如移动中的露营车上的位置）最多在每个更新间隔刷新一次预测。"}),`
`,(0,n.jsx)(e.p,{children:"预测始终是基于天气和历史数据的估算，而不是对电池板实际产生功率的测量。"}),`
`,(0,n.jsxs)(e.h2,{id:"已知限制",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"免费服务提供较低的数据分辨率，更新频率较低，并且仅支持单个平面。更频繁的更新和多个平面需要付费的 Forecast.Solar 账户。"}),`
`,(0,n.jsx)(e.li,{children:"您的电池板位置必须被 EU Photovoltaic Geographical Information System 覆盖。"}),`
`,(0,n.jsxs)(e.li,{children:["倾角和方位角传感器在每次计划预测更新时读取，而不是在它们变化的那一刻。请参阅",(0,n.jsx)(e.a,{href:"#data-updates",children:"数据更新"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["所选传感器永远不会被固定值替换。如果设置后无法读取传感器，预测将继续使用其最后一次读数并记录一次警告。当传感器可以再次读取时，下一次预测更新将使用其新值。最后一次读数不会在重启或重新加载集成后保留。如果此时仍无法读取传感器，设置将重试。请参阅",(0,n.jsx)(e.a,{href:"#troubleshooting",children:"故障排除"}),"下的 ",(0,n.jsx)(e.strong,{children:"Setup keeps retrying because of a sensor"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"故障排除",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"因某个传感器导致设置不断重试"}),`
`,(0,n.jsxs)(e.h3,{id:"症状设置重试并报出提及某个传感器的错误",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设置重试并报出提及某个传感器的错误",children:"#"}),"症状：设置重试并报出提及某个传感器的错误"]}),`
`,(0,n.jsx)(e.p,{children:"集成显示它正在重试设置，并且错误中提到了倾角或方位角传感器。"}),`
`,(0,n.jsxs)(e.h4,{id:"描述",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsxs)(e.p,{children:["在设置期间，包括重启或重新加载集成之后，每个所选传感器都必须可读取。如果传感器不存在、处于 ",(0,n.jsx)(e.code,{children:"unavailable"})," 或 ",(0,n.jsx)(e.code,{children:"unknown"})," 状态、报告的不是数字，或报告的值超出范围，则无法读取该传感器。集成会持续重试，直到可以读取该传感器。如果 Home Assistant 仍在启动中，它会在启动完成后立即重试。"]}),`
`,(0,n.jsxs)(e.h4,{id:"解决方法",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["检查错误中提到的传感器是否存在，并报告可接受范围内的数字。请参阅",(0,n.jsx)(e.a,{href:"#configuration",children:"配置"}),"下的传感器描述。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果您删除了该传感器，请重新配置平面并选择另一个传感器或固定值。请参阅",(0,n.jsx)(e.a,{href:"#reconfiguring-a-plane",children:"重新配置平面"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"移除集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。无需额外步骤。"}),`
`,(0,n.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"设备"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集线器"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"服务"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要确认，请选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(e.strong,{children:"移除"}),"或",(0,n.jsx)(e.strong,{children:"保留"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(a,{...s})}):a(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fforecast_solar.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"更改位置",text:"更改位置",depth:3},{id:"配置选项",text:"配置选项",depth:2},{id:"添加多个平面",text:"添加多个平面",depth:2},{id:"重新配置平面",text:"重新配置平面",depth:3},{id:"使用-forecastsolar-账户",text:"使用 Forecast.Solar 账户",depth:2},{id:"调整估算值",text:"调整估算值",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"在能源仪表盘中使用预测",text:"在能源仪表盘中使用预测",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"示例",text:"示例",depth:2},{id:"自动化对明天的高太阳能预测采取行动",text:"自动化：对明天的高太阳能预测采取行动",depth:3},{id:"自动化在太阳能产量峰值时采取行动",text:"自动化：在太阳能产量峰值时采取行动",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状设置重试并报出提及某个传感器的错误",text:"症状：设置重试并报出提及某个传感器的错误",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Forecast.Solar",headingTitle:"Forecast.Solar",frontmatter:{title:"Forecast.Solar",ha_release:2021.7,ha_domain:"forecast_solar",ha_integration_type:"service",ha_category:["Solar & batteries"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@klaasnicolaas","@frenck"],ha_platforms:["diagnostics","sensor"],description:"有关如何在 Home Assistant 中集成 Forecast.Solar 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中集成 Forecast.Solar 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:t})}}]);