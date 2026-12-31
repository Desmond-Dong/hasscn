"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["bq7"],{Bd(e,s,n){n.N(s);var i=n.r("X1"),r=n.r("l"),c=n.r("A");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"设置程序和选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置程序和选项",children:"#"}),"设置程序和选项"]}),`
`,(0,i.jsx)(s.p,{children:"使用此动作在 Home Connect 家电上启动或选择一个程序，例如启动洗碗机的节能洗涤程序，或选择一个准备冲泡的咖啡程序。如果省略程序，该动作将为已处于活动状态或已选择的程序设置选项，因此您可以调整正在运行的程序。"}),`
`,(0,i.jsx)(s.p,{children:"您始终需要选择家电，以及该动作是作用于活动程序还是已选程序。之后，您可以选择一个程序、设置一个或多个选项，或两者同时进行。可用选项取决于家电类型，因此洗衣机和咖啡机会显示不同的选项。"}),`
`,(0,i.jsx)(c.P,{type:"important",title:"Important",children:(0,i.jsx)(s.p,{children:`
您必须提供程序或至少一个选项。如果两者都未提供，该动作将不执行任何操作并报告错误。`})}),`
`,(0,i.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,i.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,i.jsx)(s.p,{children:"要从自动化或脚本中设置程序和选项："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["打开现有的自动化或脚本，或选择 ",(0,i.jsx)(s.strong,{children:"创建自动化"})," > ",(0,i.jsx)(s.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果您正在设置新的自动化，请在 ",(0,i.jsx)(s.strong,{children:"当"})," 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"然后执行"})," 部分，选择 ",(0,i.jsx)(s.strong,{children:"添加动作"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["从动作列表中，搜索并选择 ",(0,i.jsx)(s.strong,{children:"Home Connect: Set program and options"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"选择您要控制的家电。"}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"作用于"})," 下，选择该动作是作用于活动程序还是已选程序。"]}),`
`,(0,i.jsx)(s.li,{children:"可选：为您的家电选择一个程序并设置任意选项。"}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"ui-中的选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Device"})}),"：您要控制的 Home Connect 家电。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Affects to"})}),"：该动作是作用于活动程序（当前正在运行的程序）还是已选程序（已排队等待运行的程序）。选择 ",(0,i.jsx)(s.strong,{children:"活动程序"})," 或 ",(0,i.jsx)(s.strong,{children:"已选程序"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Program"})}),"（可选）：要启动或选择的程序。设置后，家电将根据 ",(0,i.jsx)(s.strong,{children:"作用于"})," 的值启动或选择此程序。留空时，该动作仅为活动或已选程序设置选项。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:[`此外，UI 会为每种家电类型显示选项组。仅会使用适用于您家电的选项。
完整列表请参见`,(0,i.jsx)(s.a,{href:"#program-options",children:"程序选项"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"在-yaml-中使用此动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,i.jsxs)(s.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["在 YAML 中，此动作写作 ",(0,i.jsx)(s.code,{children:"home_connect.set_program_and_options"}),"。一个启动洗碗机节能程序的基本示例如下："]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: home_connect.set_program_and_options"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    device_id: a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    affects_to: active_program"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    program: dishcare_dishwasher_program_eco_50"})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"device_id"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，必需）：您要控制的 Home Connect 家电的设备 ID。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"affects_to"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，必需）：该动作是作用于活动程序还是已选程序。使用 ",(0,i.jsx)(s.code,{children:"active_program"})," 或 ",(0,i.jsx)(s.code,{children:"selected_program"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"program"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，可选）：要启动或选择的程序。设置后，家电将根据 ",(0,i.jsx)(s.code,{children:"affects_to"})," 的值启动或选择此程序。省略时，该动作仅为活动或已选程序设置选项。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["此外，您可以在 ",(0,i.jsx)(s.code,{children:"data"}),` 部分以额外键的形式传递程序选项。仅会使用适用于您家电的选项。
完整列表请参见`,(0,i.jsx)(s.a,{href:"#program-options",children:"程序选项"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"程序选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#程序选项",children:"#"}),"程序选项"]}),`
`,(0,i.jsxs)(s.p,{children:["可设置的选项取决于家电类型。在 UI 中，它们显示在可折叠的组中。在 YAML 中，您可以在 ",(0,i.jsx)(s.code,{children:"data"})," 部分将它们作为额外键添加。"]}),`
`,(0,i.jsx)(c.P,{type:"note",title:"Note",children:(0,i.jsx)(s.p,{children:`
所有温度选项均以摄氏度为单位。如果您的家电使用华氏度，Home Assistant 会在将值发送到家电时自动将其转换为华氏度。`})}),`
`,(0,i.jsx)(s.p,{children:"空调选项："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"heating_ventilation_air_conditioning_air_conditioner_option_setpoint_temperature"}),": 目标温度，空调将保持该温度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"heating_ventilation_air_conditioning_air_conditioner_option_fan_speed_percentage"}),": 风扇速度百分比（1 到 100）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"heating_ventilation_air_conditioning_air_conditioner_option_fan_speed_mode"}),": 风扇速度模式，手动或自动。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"清洁机器人选项："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"consumer_products_cleaning_robot_option_reference_map_id"}),": 使用哪个参考地图。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"consumer_products_cleaning_robot_option_cleaning_mode"}),": 首选清洁模式。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"consumer_products_cleaning_robot_option_suction_power"}),": 吸力。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"咖啡机选项："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"consumer_products_coffee_maker_option_bean_amount"}),": 使用的咖啡豆量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"consumer_products_coffee_maker_option_fill_quantity"}),": 用的水量，以毫升为单位。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"consumer_products_coffee_maker_option_coffee_temperature"}),": 咖啡温度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"consumer_products_coffee_maker_option_bean_container_selection"}),": 首选豆仓。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"consumer_products_coffee_maker_option_flow_rate"}),": 水与咖啡的接触时间，影响咖啡浓度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"consumer_products_coffee_maker_option_multiple_beverages"}),": 是否启用双份出液。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"consumer_products_coffee_maker_option_coffee_milk_ratio"}),": 牛奶量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"consumer_products_coffee_maker_option_hot_water_temperature"}),": 热水温度，适合所泡茶的类型。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"洗碗机选项："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"b_s_h_common_option_start_in_relative"}),": 程序应何时开始，以距现在的秒数表示。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"dishcare_dishwasher_option_intensiv_zone"}),": 对下层碗篮施加更高的喷淋压力，用于清洗非常脏的锅具。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"dishcare_dishwasher_option_brilliance_dry"}),": 特殊烘干程序，让玻璃杯和塑料制品更加光亮。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"dishcare_dishwasher_option_vario_speed_plus"}),": 在保持常规清洗和烘干效果的同时，将程序运行时间缩短最多 66%。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"dishcare_dishwasher_option_silence_on_demand"}),": 在选定时间段内启用超静音模式。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"dishcare_dishwasher_option_half_load"}),": 针对较小负载的经济清洗，节省能源、水和时间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"dishcare_dishwasher_option_extra_dry"}),": 为玻璃杯和塑料餐具提供更好的烘干效果。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"dishcare_dishwasher_option_hygiene_plus"}),": 在更高温度下清洗，实现最大程度的卫生洁净。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"dishcare_dishwasher_option_eco_dry"}),": 自动打开门以实现节能烘干。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"dishcare_dishwasher_option_zeolite_dry"}),": 特殊烘干程序，改善玻璃杯、盘子和塑料餐具的烘干效果。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"烘干机选项："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"laundry_care_dryer_option_drying_target"}),": 烘干目标，例如熨烫干、储藏干或特干。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"油烟机选项："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"cooking_common_option_hood_venting_level"}),": 所需的风扇档位。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"cooking_common_option_hood_intensive_level"}),": 强力档位。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"烤箱选项："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"cooking_oven_option_setpoint_temperature"}),": 烤箱保持的炉腔目标温度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"b_s_h_common_option_duration"}),": 程序的运行时间，超过该时间后家电将停止。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"cooking_oven_option_fast_pre_heat"}),": 快速加热烹饪腔。设定温度必须至少为 100 °C（212 °F），否则此选项不会激活。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"保温抽屉选项："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"cooking_oven_option_warming_level"}),": 保温抽屉的档位。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"洗衣机选项："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"laundry_care_washer_option_temperature"}),": 洗涤程序的温度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"laundry_care_washer_option_spin_speed"}),": 程序的脱水转速。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"laundry_care_washer_option_stains"}),": 要处理的污渍类型。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"b_s_h_common_option_finish_in_relative"}),": 程序应何时结束，以距现在的秒数表示。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"laundry_care_common_option_silent_mode"}),": 激活静音模式。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"laundry_care_washer_option_i_dos_1_active"}),": 激活 i-Dos 1 洗涤剂投放。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"laundry_care_washer_option_i_dos_2_active"}),": 激活 i-Dos 2 洗涤剂投放。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"laundry_care_washer_option_intensive_plus"}),": 针对重度脏污衣物的强力洗涤。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"laundry_care_washer_option_less_ironing"}),": 温和处理衣物以减少褶皱。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"laundry_care_washer_option_mini_load"}),": 激活小负载选项。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"laundry_care_washer_option_prewash"}),": 在程序中添加预洗循环。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"laundry_care_washer_option_rinse_hold"}),": 激活免排水（漂洗暂停）选项。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"laundry_care_washer_option_soak"}),": 激活浸泡。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"laundry_care_washer_option_water_plus"}),": 激活加水选项。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"laundry_care_common_option_vario_perfect"}),": 节省能源（Eco Perfect）或时间（Speed Perfect）。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"了解更多",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"可用的程序和选项取决于您的家电，并非每台家电都支持此处列出的所有选项。Home Connect API 并不总是与 Home Connect 应用一致，因此应用中可用的某些选项可能无法通过 Home Assistant 使用。"}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"affects_to"})," 的值决定您是更改当前正在运行的程序，还是已排队等待下一个运行的程序。"]}),`
`,(0,i.jsx)(s.li,{children:"相对时间选项（如相对开始时间和相对结束时间）以秒为单位设置。例如，值 9000 表示 2 小时 30 分钟后。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"亲自试一试",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,i.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,i.jsx)(s.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,i.jsxs)(s.h2,{id:"更多示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,i.jsx)(s.p,{children:"此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。"}),`
`,(0,i.jsx)(c.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(s.kbd,{children:"Cmd"}),"+",(0,i.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(s.h3,{id:"自动化在电价便宜时夜间启动洗碗机",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化在电价便宜时夜间启动洗碗机",children:"#"}),"自动化：在电价便宜时夜间启动洗碗机"]}),`
`,(0,i.jsx)(s.p,{children:"由于夜间电价通常更便宜，此自动化会在电价下降时启动一个安静的节能程序，但仅在 22:00 到 06:00 之间运行。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"触发器"}),`: 数值状态越过阈值
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"实体"}),": 电价"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"低于"}),": ",(0,i.jsx)(s.code,{children:"0.1"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"条件"}),": 洗碗机门已关闭"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"动作"}),`: Home Connect: Set program and options
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"设备 ID"}),": ",(0,i.jsx)(s.code,{children:"a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"作用于"}),": 活动程序"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"程序"}),": Eco 50ºC"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"按需静音"}),": 开"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"查看 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Start the dishwasher when electricity is cheap"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.electricity_price"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      below: 0.10"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: state"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.dishwasher_door"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      state: "off"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: time"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      after: "22:00:00"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      before: "06:00:00"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: home_connect.set_program_and_options"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        device_id: a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        affects_to: active_program"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        program: dishcare_dishwasher_program_eco_50"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        dishcare_dishwasher_option_silence_on_demand: true"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,i.jsxs)(s.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,i.jsx)(s.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,i.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,i.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,i.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,i.jsx)(c.P,{type:"tip",title:"Tip",children:(0,i.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,i.jsxs)(s.h2,{id:"相关动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,i.jsx)(s.p,{children:"探索相关动作："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/actions/home_connect.start_selected_program/index.html",children:"启动已选程序"}),"：启动 Home Connect 家电上已选择的程序。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/actions/home_connect.change_setting/index.html",children:"更改设置"}),"：更改 Home Connect 电器上的某项设置。"]}),`
`]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fhome_connect.set_program_and_options.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"程序选项",text:"程序选项",depth:3},{id:"了解更多",text:"了解更多",depth:2},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化在电价便宜时夜间启动洗碗机",text:"自动化：在电价便宜时夜间启动洗碗机",depth:3},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"设置程序和选项",headingTitle:"设置程序和选项",frontmatter:{title:"设置程序和选项",action:"home_connect.set_program_and_options",domain:"home_connect",description:"在 Home Connect 家电上启动或选择一个程序，或为当前活动或已选程序设置选项。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["home_connect.start_selected_program","home_connect.change_setting"],search:!1},description:"在 Home Connect 家电上启动或选择一个程序，或为当前活动或已选程序设置选项。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:d})}}]);