"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["xft"],{Vt(e,s,i){i.N(s);var n=i.r("X1"),t=i.r("l"),r=i.r("A");function a(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...t.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"自定义实体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自定义实体",children:"#"}),"自定义实体"]}),`
`,(0,n.jsx)(s.p,{children:`添加新设备后，您可能会发现其自动分配的实体 ID 过于技术化，或者想要更改实体的名称。
您可以个性化这些元素或修改其他属性，例如图标。`}),`
`,(0,n.jsxs)(s.h2,{id:"关于实体命名及相关元素的建议",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于实体命名及相关元素的建议",children:"#"}),"关于实体命名及相关元素的建议"]}),`
`,(0,n.jsx)(s.p,{children:`To organize your Home Assistant setup, use short names for floors, areas, devices, and entities.
Assign devices to areas and areas to floors instead of repeating their location in every name.
Home Assistant can use this information when it creates new entity IDs.
To avoid repeated names, don't include the area name in a device name, and don't include the area or device name in an entity name.`}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.em,{children:"实体名称"})," 用于标识特定的功能或数据点，例如 ",(0,n.jsx)(s.code,{children:"Temperature"})," 或 ",(0,n.jsx)(s.code,{children:"Power"}),`。
默认情况下，当实体属于某个设备时，Home Assistant 会将设备名称与实体名称一起显示，例如 `,(0,n.jsx)(s.code,{children:"Thermostat Temperature"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果设备是一个",(0,n.jsx)(s.a,{href:"#parent-and-child-devices",children:"子设备"}),"，例如插线板上的一个插座，Home Assistant 还会添加父设备的名称，除非该子设备有自己的区域。"]}),`
`,(0,n.jsx)(s.p,{children:`重命名实体时，只需输入实体名称。
Home Assistant 会在需要的地方添加设备名称。`}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.em,{children:"实体 ID"})," 用于在自动化、脚本和其他配置中标识实体，例如 ",(0,n.jsx)(s.code,{children:"sensor.living_room_thermostat_temperature"}),`。
更改实体名称不会更改其实体 ID。
重命名楼层、区域或设备，或将设备移动到另一个区域，也不会更改实体 ID。
自动化、脚本和历史记录通过实体 ID 引用实体，因此重命名后它们仍能正常工作。
如果您使用的`,(0,n.jsx)(s.a,{href:"/home-assistant/docs/templating/index.html",children:"模板"}),"通过名称查找区域、楼层或设备，例如 ",(0,n.jsx)(s.code,{children:'area_entities("Living room")'}),"，请在重命名后更新模板中的名称。"]}),`
`,(0,n.jsx)(s.p,{children:"在您的 Home Assistant 设置中请遵循以下建议："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["Name each item for what it is, rather than where it is or what it belongs to. For example, name an area ",(0,n.jsx)(s.code,{children:"Living room"})," instead of ",(0,n.jsx)(s.code,{children:"Ground floor living room"}),", and a device ",(0,n.jsx)(s.code,{children:"Multi sensor"})," instead of ",(0,n.jsx)(s.code,{children:"Office multi sensor"}),"."]}),`
`,(0,n.jsxs)(s.li,{children:["Give each area and floor a unique name. Unlike devices and entities, two areas cannot have the same name. For example, if you have a bathroom on each floor, name them ",(0,n.jsx)(s.code,{children:"Bathroom"})," and ",(0,n.jsx)(s.code,{children:"Guest bathroom"}),"."]}),`
`,(0,n.jsxs)(s.li,{children:["Use the device name to identify the physical device and the entity name to identify what the device reports or controls. For example, a device named ",(0,n.jsx)(s.code,{children:"Thermostat"})," can have an entity named ",(0,n.jsx)(s.code,{children:"Temperature"}),`.
For a smart plug, you can keep a name for the hardware, such as `,(0,n.jsx)(s.code,{children:"Smart plug"}),", or name it after the appliance it controls, such as ",(0,n.jsx)(s.code,{children:"Coffee machine"}),". Choose the name that helps you find the device."]}),`
`,(0,n.jsxs)(s.li,{children:["If an entity represents the main function of its device, such as the switch of a smart plug, rename the device instead of the entity. Then ",(0,n.jsxs)(s.a,{href:"#changing-the-attributes-of-an-entity",children:["turn on ",(0,n.jsx)(s.strong,{children:"Main entity of the device"})]})," for that entity. For example, rename a smart plug to ",(0,n.jsx)(s.code,{children:"Coffee machine"}),", and its switch is shown as ",(0,n.jsx)(s.code,{children:"Coffee machine"})," instead of ",(0,n.jsx)(s.code,{children:"Smart plug Switch"}),"."]}),`
`,(0,n.jsxs)(s.li,{children:["Leave ",(0,n.jsx)(s.strong,{children:"Main entity of the device"})," turned off for devices with several functions of equal importance, such as a multi sensor or a weather station. Give each of their entities a short name for its function instead, such as ",(0,n.jsx)(s.code,{children:"Temperature"})," and ",(0,n.jsx)(s.code,{children:"Humidity"}),"."]}),`
`,(0,n.jsxs)(s.li,{children:[`An entity can measure or control something in a different area than its device.
This is common for devices that are installed in one place but serve other rooms, such as a multi-channel relay in your fuse box that switches the lights in several rooms.
In that case, `,(0,n.jsx)(s.a,{href:"/home-assistant/docs/organizing/areas/index.html#to-assign-an-entity-to-a-different-area-than-its-device",children:"assign the entity its own area"}),`, and Home Assistant shows the entity name without the device name.
For example, a ventilation unit in the attic can have a sensor for the outdoor air at its intake.
Assign that sensor to your outdoor area, and it's shown as `,(0,n.jsx)(s.code,{children:"Air temperature"})," instead of ",(0,n.jsx)(s.code,{children:"Ventilation unit Air temperature"}),"."]}),`
`,(0,n.jsx)(s.li,{children:"If a device gets its name from another system, such as Zigbee2MQTT, and that name already includes the area or the function, rename the device in Home Assistant. You can also change the name in the other system."}),`
`,(0,n.jsxs)(s.li,{children:["Give otherwise identical devices a distinguishing name that is meaningful to you. For example, use ",(0,n.jsx)(s.code,{children:"Left window sensor"})," and ",(0,n.jsx)(s.code,{children:"Right window sensor"})," if their position is how you tell them apart."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/docs/organizing/areas/index.html#assigning-an-area-to-a-device-from-the-devices-dashboard",children:"Assign an area to each device"})," and ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/organizing/areas/index.html#assigning-areas-to-floors-and-adding-labels",children:"assign a floor to each area"}),". Home Assistant uses this information in pickers, dialogs, and tables, so you do not need to include the location in the names of areas, devices, and entities."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/dashboards/naming/index.html",children:"Change the displayed name on a dashboard card"})," when you only want a different label in that dashboard. You can choose which parts of the name to show, or enter your own text. You do not need to change the entity name."]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:`如果您已经在使用适合自己的命名策略，则无需重命名现有项目。
将这些建议用于新项目，或在现有名称使项目难以识别时使用。`}),`
`,(0,n.jsxs)(s.h2,{id:"更改实体的属性",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改实体的属性",children:"#"}),"更改实体的属性"]}),`
`,(0,n.jsx)(s.p,{children:"要更改实体属性，请按照以下步骤操作："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Settings > Devices & services > Entities in your Home Assistant instance."})})," 并从列表中选择该实体。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["在右上角，选择 ",(0,n.jsx)(s.strong,{children:"Settings"})," [mdi:cog-outline]。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"输入或编辑属性："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["输入或编辑实体 ID，例如将其缩短为 ",(0,n.jsx)(s.code,{children:"binary_sensor.lumi_sensor_aq2_opening"}),"。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"您可以使用小写字母、数字和下划线。"}),`
`,(0,n.jsx)(s.li,{children:"ID 不能以下划线开头或结尾。"}),`
`,(0,n.jsx)(s.li,{children:"要撤销更改并将 ID 恢复为默认值，请选择 [mdi:restore] 图标。"}),`
`,(0,n.jsxs)(s.li,{children:["要为设备重新生成所有实体 ID，请前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/devices/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/devices.svg",alt:"Open Settings > Devices & services > Devices in your Home Assistant instance."})}),"，选择该设备，然后选择 ",(0,n.jsx)(s.strong,{children:"Menu"})," [mdi:dots-vertical] > ",(0,n.jsx)(s.strong,{children:"Recreate entity IDs"}),`。
重新生成实体 ID 会使用当前的实体 ID 格式生成新的实体 ID。
它不会更改实体名称。`]}),`
`,(0,n.jsxs)(s.li,{children:[`用于生成实体 ID 的术语取决于几个因素。优先级如下：
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"如果您更改了实体的名称，将使用实体名称。"}),`
`,(0,n.jsx)(s.li,{children:"集成建议的实体 ID（只有少数集成会这样做）。"}),`
`,(0,n.jsx)(s.li,{children:`用户语言中的默认名称（如果使用拉丁字母）。
如果使用的不是拉丁字母，实体 ID 将基于英文默认名称。这是因为实体 ID 必须使用小写字母、数字和下划线。`}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"输入或编辑实体名称。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["要恢复为集成提供的名称，请在名称字段中选择 ",(0,n.jsx)(s.strong,{children:"Restore default name"})," [mdi:restore]，然后选择 ",(0,n.jsx)(s.strong,{children:"Update"}),"。如果集成没有为该实体提供名称，这将改为打开 ",(0,n.jsx)(s.strong,{children:"Main entity of the device"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果实体代表其设备的主要功能，您可以改为打开 ",(0,n.jsx)(s.strong,{children:"Main entity of the device"}),"。此时实体将以设备名称来称呼。例如，如果名为 ",(0,n.jsx)(s.code,{children:"Coffee machine"})," 的智能插座有一个名为 ",(0,n.jsx)(s.code,{children:"Power"})," 的实体，该实体将显示为 ",(0,n.jsx)(s.code,{children:"Coffee machine"})," 而不是 ",(0,n.jsx)(s.code,{children:"Coffee machine Power"}),"。该实体还会使用其设备的区域。要重命名设备，请选择 ",(0,n.jsx)(s.strong,{children:"change the device name"}),"，或按照",(0,n.jsx)(s.a,{href:"#renaming-a-device",children:"重命名设备"}),"中的步骤操作。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["如有需要，您可以从 ",(0,n.jsx)(s.strong,{children:"Show as"})," 菜单中选择不同的",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/homeassistant/index.html#device-class",children:"设备类别（device class）"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["如果愿意，可以添加",(0,n.jsx)(s.a,{href:"/home-assistant/docs/organizing/labels/index.html",children:"标签（label）"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["要应用更改，请选择 ",(0,n.jsx)(s.strong,{children:"Update"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"如果您更改了实体 ID，并且在自动化或脚本中使用了该实体，请同时更新那里的实体 ID。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"仅更改实体名称不会影响您的自动化或脚本，因为它们引用的是实体 ID。"}),`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，打开相应的标签页，找到您的自动化或脚本。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"重命名设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重命名设备",children:"#"}),"重命名设备"]}),`
`,(0,n.jsxs)(s.p,{children:["设备名称和实体名称是相互独立的，重命名设备不会更改其实体的名称。在实体需要更多上下文的地方，例如仪表盘卡片或实体选择器中，Home Assistant 会将设备名称与实体名称一起显示。例如，如果您将设备 ",(0,n.jsx)(s.code,{children:"Smart plug"})," 重命名为 ",(0,n.jsx)(s.code,{children:"Coffee machine"}),"，其 ",(0,n.jsx)(s.code,{children:"Power"})," 实体将显示为 ",(0,n.jsx)(s.code,{children:"Coffee machine Power"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"要重命名设备，请按照以下步骤操作："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/devices/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/devices.svg",alt:"Open Settings > Devices & services > Devices in your Home Assistant instance."})})," 并选择该设备。"]}),`
`,(0,n.jsxs)(s.li,{children:["在右上角，选择 ",(0,n.jsx)(s.strong,{children:"Edit settings"})," ([mdi:pencil])。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"Name"}),` 字段中，输入新名称。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"要恢复为集成提供的名称，请清空该字段。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["要应用更改，请选择 ",(0,n.jsx)(s.strong,{children:"Update"}),"。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"重命名设备不会更改其实体的实体 ID，因此您的自动化和脚本仍能正常工作。"}),`
`,(0,n.jsxs)(s.h2,{id:"隐藏的实体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#隐藏的实体",children:"#"}),"隐藏的实体"]}),`
`,(0,n.jsxs)(s.p,{children:["当您不需要看到某个实体但仍希望它正常工作时，可以将其隐藏。例如，如果您将多盏灯合并为一个",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/group/index.html",children:"灯组（light group）"}),"，可以隐藏单个灯，只显示灯组。"]}),`
`,(0,n.jsx)(s.p,{children:"隐藏的实体仍会正常工作："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"其状态仍会更新，其历史记录仍会被记录。"}),`
`,(0,n.jsx)(s.li,{children:"直接使用该实体的自动化、脚本和仪表盘卡片仍能正常工作。"}),`
`,(0,n.jsx)(s.li,{children:"您仍然可以通过动作控制它。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"Home Assistant 会在以下位置跳过隐藏的实体："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Home Assistant 自动填充的仪表盘。您仍然可以自己将隐藏的实体添加到仪表盘中。"}),`
`,(0,n.jsx)(s.li,{children:"以区域、设备或标签为目标的触发器、条件和动作。要以隐藏的实体为目标，请直接选择该实体。"}),`
`,(0,n.jsxs)(s.li,{children:["语音助手，例如 Assist：新添加的隐藏实体默认不会被暴露。隐藏一个已经暴露的实体不会改变这一点。要查看哪些实体被暴露，请前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/voice_assistants/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/voice_assistants.svg",alt:"Open Settings > Voice assistants in your Home Assistant instance."})})," 并选择 ",(0,n.jsx)(s.strong,{children:"Expose"})," 标签页。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["一些集成会为您隐藏实体。例如，如果您在创建",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/group/index.html#group-options",children:"分组辅助元素（group helper）"}),"时打开了 ",(0,n.jsx)(s.strong,{children:"Hide members"}),"，该分组的成员将被隐藏。这些实体的设置会显示是谁隐藏了它们，例如 ",(0,n.jsx)(s.strong,{children:"Hidden by Integration."})]}),`
`,(0,n.jsxs)(s.h2,{id:"隐藏与禁用实体的对比",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#隐藏与禁用实体的对比",children:"#"}),"隐藏与禁用实体的对比"]}),`
`,(0,n.jsx)(s.p,{children:"隐藏和禁用都能让实体不碍事，但它们的工作方式不同。隐藏的实体仍会正常工作，Home Assistant 只是在某些位置跳过它。禁用的实体则完全不会被添加到 Home Assistant 中：它没有状态，不会记录历史，您也无法控制它。"}),`
`,(0,n.jsx)(s.p,{children:"对于仍然需要但不想看到的实体，请将其隐藏。对于完全不需要的实体，请将其禁用。"}),`
`,(0,n.jsxs)(s.p,{children:["添加设备时，许多集成会禁用其中一些较少使用的实体，例如信号强度。要使用这些实体之一，请启用它。具体步骤请参阅",(0,n.jsx)(s.a,{href:"#disabling-or-enabling-an-entity",children:"禁用或启用实体"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"隐藏实体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#隐藏实体",children:"#"}),"隐藏实体"]}),`
`,(0,n.jsx)(s.p,{children:"要隐藏实体，请按照以下步骤操作："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Settings > Devices & services > Entities in your Home Assistant instance."})})," 并从列表中选择该实体。"]}),`
`,(0,n.jsxs)(s.li,{children:["在右上角，选择 ",(0,n.jsx)(s.strong,{children:"Settings"})," [mdi:cog-outline]。"]}),`
`,(0,n.jsxs)(s.li,{children:["关闭 ",(0,n.jsx)(s.strong,{children:"Visible"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Update"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["要重新显示该实体，请打开 ",(0,n.jsx)(s.strong,{children:"Visible"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"要一次隐藏多个实体，请按照以下步骤操作："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Settings > Devices & services > Entities in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在表格上方，选择 ",(0,n.jsx)(s.strong,{children:"Enter selection mode"})," [mdi:format-list-checks]，然后选择这些实体。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Action"})," [mdi:dots-vertical] > ",(0,n.jsx)(s.strong,{children:"Hide selected"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["要确认，请选择 ",(0,n.jsx)(s.strong,{children:"Hide"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["要重新显示它们，请选择 ",(0,n.jsx)(s.strong,{children:"Action"})," [mdi:dots-vertical] > ",(0,n.jsx)(s.strong,{children:"Unhide selected"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"禁用或启用实体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#禁用或启用实体",children:"#"}),"禁用或启用实体"]}),`
`,(0,n.jsx)(s.p,{children:"要禁用实体，请按照以下步骤操作："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Settings > Devices & services > Entities in your Home Assistant instance."})})," 并从列表中选择该实体。"]}),`
`,(0,n.jsxs)(s.li,{children:["在右上角，选择 ",(0,n.jsx)(s.strong,{children:"Settings"})," [mdi:cog-outline]。"]}),`
`,(0,n.jsxs)(s.li,{children:["关闭 ",(0,n.jsx)(s.strong,{children:"Enabled"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Update"}),"。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"要启用实体，请按照以下步骤操作："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`找到被禁用的实体：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["在其设备页面上，选择显示禁用实体数量的链接，例如 ",(0,n.jsx)(s.strong,{children:"+2 disabled entities"}),"。然后选择该实体。"]}),`
`,(0,n.jsxs)(s.li,{children:["或者，前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Settings > Devices & services > Entities in your Home Assistant instance."})}),"。在 ",(0,n.jsx)(s.strong,{children:"Filters"})," 中的 ",(0,n.jsx)(s.strong,{children:"Status"})," 下，选择 ",(0,n.jsx)(s.strong,{children:"Disabled"}),"。然后选择该实体。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["在右上角，选择 ",(0,n.jsx)(s.strong,{children:"Settings"})," [mdi:cog-outline]。"]}),`
`,(0,n.jsxs)(s.li,{children:["打开 ",(0,n.jsx)(s.strong,{children:"Enabled"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Update"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"结果：系统会提示您该实体将在短暂延迟后添加，或者您需要先重启 Home Assistant。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"要一次禁用或启用多个实体，请按照以下步骤操作："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Settings > Devices & services > Entities in your Home Assistant instance."})}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["要启用实体，请在 ",(0,n.jsx)(s.strong,{children:"Filters"})," 中的 ",(0,n.jsx)(s.strong,{children:"Status"})," 下选择 ",(0,n.jsx)(s.strong,{children:"Disabled"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["在表格上方，选择 ",(0,n.jsx)(s.strong,{children:"Enter selection mode"})," [mdi:format-list-checks]，然后选择这些实体。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Action"})," [mdi:dots-vertical] > ",(0,n.jsx)(s.strong,{children:"Disable selected"})," 或 ",(0,n.jsx)(s.strong,{children:"Enable selected"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["要确认，请选择 ",(0,n.jsx)(s.strong,{children:"Disable"})," 或 ",(0,n.jsx)(s.strong,{children:"Enable"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"结果：当您启用实体时，系统会提示您它们将在短暂延迟后添加，或者您需要先重启 Home Assistant。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"更改新实体的实体-id-格式",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改新实体的实体-id-格式",children:"#"}),"更改新实体的实体 ID 格式"]}),`
`,(0,n.jsxs)(s.p,{children:[`Home Assistant generates entity IDs for new entities from the parts you include in the entity ID format, such as the floor, area, parent device, device, and entity name.
For example, a temperature sensor on a thermostat in the living room might have the entity ID `,(0,n.jsx)(s.code,{children:"sensor.living_room_thermostat_temperature"}),`.
By default, the format uses the area, parent device, device, and entity name, in that order.
For more information about parent devices, refer to `,(0,n.jsx)(s.a,{href:"#parent-and-child-devices",children:"Parent and child devices"}),`.
Parts without a value are left out.
The entity ID format only applies to entity IDs.
It doesn't change the names shown in the UI.
For example, the area is part of the default entity ID format, but it's not part of the default name that Home Assistant shows on dashboards.
To show the area on a dashboard card, `,(0,n.jsx)(s.a,{href:"/home-assistant/dashboards/naming/index.html",children:"change the displayed name"}),`.
To get the most out of the default entity ID format, check the `,(0,n.jsx)(s.a,{href:"#recommendations-on-entity-naming-and-related-elements",children:"recommendations on entity naming and related elements"}),"."]}),`
`,(0,n.jsx)(s.p,{children:"不过，您可以通过定义使用哪些部分及其顺序来更改实体 ID 的默认格式。您设置的新格式仅在 Home Assistant 生成新实体 ID 时使用，因此现有实体将保留其当前的实体 ID。您之后仍可以在实体设置中重命名实体 ID。"}),`
`,(0,n.jsx)(r.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
一些集成会为新实体建议自己的实体 ID。在这种情况下，不会使用此格式。`})}),`
`,(0,n.jsx)(s.p,{children:"要更改格式："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.strong,{children:"Settings"})," > ",(0,n.jsx)(s.strong,{children:"System"})," > ",(0,n.jsx)(s.strong,{children:"Entity ID format"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["添加、删除或重新排序 ",(0,n.jsx)(s.strong,{children:"Floor"}),"、",(0,n.jsx)(s.strong,{children:"Area"}),"、",(0,n.jsx)(s.strong,{children:"Parent device"}),"、",(0,n.jsx)(s.strong,{children:"Device"})," 和 ",(0,n.jsx)(s.strong,{children:"Entity"})," 部分，以构建您想要的格式。",(0,n.jsx)(s.strong,{children:"Examples"})," 会显示有父设备和没有父设备的设备的结果。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["如果您想恢复为默认格式，请选择 ",(0,n.jsx)(s.strong,{children:"Reset to default"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"当您为设备重新生成实体 ID 时，Home Assistant 将使用新格式来生成它们。"}),`
`,(0,n.jsx)(r.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(s.p,{children:[`
If your device names already include the area, such as `,(0,n.jsx)(s.code,{children:"Kitchen light switch"})," for a device in your kitchen, the area appears twice in new entity IDs, such as ",(0,n.jsx)(s.code,{children:"switch.kitchen_kitchen_light_switch"}),`.
To avoid this, remove `,(0,n.jsx)(s.strong,{children:"Area"}),` from the format before you add devices or recreate entity IDs.
You can also remove the area from the device names first, and then recreate their entity IDs.`]})}),`
`,(0,n.jsxs)(s.h2,{id:"customizing-an-entity-in-yaml",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#customizing-an-entity-in-yaml",children:"#"}),"Customizing an entity in YAML"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您的实体不受支持，或者无法通过用户界面自定义所需的内容，则需要编辑 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 文件中的设置。有关实体配置变量和",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/homeassistant/index.html#device-class",children:"设备类别（device class）"}),"信息的详细说明，请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/homeassistant/index.html",children:"Home Assistant Core 集成文档"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"父设备和子设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#父设备和子设备",children:"#"}),"父设备和子设备"]}),`
`,(0,n.jsx)(s.p,{children:"有些设备由更小的部分组成，每个部分都像是一个独立的设备。例如，插线板可以将其每个插座显示为单独的设备。在 Home Assistant 中，插线板是_父设备_，每个插座是_子设备_，拥有自己的实体，例如该插座的用电量。"}),`
`,(0,n.jsx)(s.p,{children:`设备是否有子设备由提供该设备的集成决定。您无法自行添加或更改这一点。
由多个部分组成的设备，例如插线板或双联墙壁开关，最好显示为子设备。
如果您设备的集成尚不支持子设备，您可以请求其维护者添加该功能。`}),`
`,(0,n.jsx)(s.p,{children:"您可以在多个位置查看哪些设备属于一起，例如在父设备页面上会列出其子设备，而在子设备页面上会显示其所属的设备。"}),`
`,(0,n.jsxs)(s.p,{children:["By default, new entity IDs include the name of the parent device. For more information, refer to ",(0,n.jsx)(s.a,{href:"#changing-the-entity-id-format-for-new-entities",children:"Changing the entity ID format for new entities"}),"."]}),`
`,(0,n.jsxs)(s.h2,{id:"troubleshooting",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#troubleshooting",children:"#"}),"Troubleshooting"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"设备名称在实体名称中出现两次"}),`
`,(0,n.jsxs)(s.h3,{id:"symptom",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#symptom",children:"#"}),"Symptom"]}),`
`,(0,n.jsxs)(s.p,{children:["An entity is shown with the device name, or part of it, twice, such as ",(0,n.jsx)(s.code,{children:"Tasmota Lavalamp Lavalamp"}),"."]}),`
`,(0,n.jsxs)(s.h4,{id:"description",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description",children:"#"}),"Description"]}),`
`,(0,n.jsx)(s.p,{children:`Home Assistant shows the device name in front of the entity name.
If the entity name also contains the device name, that part appears twice.`}),`
`,(0,n.jsxs)(s.h4,{id:"resolution",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution",children:"#"}),"Resolution"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["Open the settings of the entity, as described in ",(0,n.jsx)(s.a,{href:"#changing-the-attributes-of-an-entity",children:"Changing the attributes of an entity"}),"."]}),`
`,(0,n.jsxs)(s.li,{children:["Remove the device name from the entity name, so that it only describes the function, such as ",(0,n.jsx)(s.code,{children:"Light"}),`.
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["If the entity represents the main function of its device, turn on ",(0,n.jsx)(s.strong,{children:"Main entity of the device"})," instead. The entity is then shown with only the device name."]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["Select ",(0,n.jsx)(s.strong,{children:"Update"}),"."]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"设备名称显示在我输入的实体名称前面"}),`
`,(0,n.jsxs)(s.h3,{id:"symptom-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#symptom-1",children:"#"}),"Symptom"]}),`
`,(0,n.jsx)(s.p,{children:"You entered a name for an entity, but Home Assistant shows the device name in front of it."}),`
`,(0,n.jsxs)(s.h4,{id:"description-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description-1",children:"#"}),"Description"]}),`
`,(0,n.jsxs)(s.p,{children:[`By default, Home Assistant shows the device name together with the entity name, so that you can tell the entities of different devices apart.
For more information, refer to the `,(0,n.jsx)(s.a,{href:"#recommendations-on-entity-naming-and-related-elements",children:"recommendations on entity naming and related elements"}),"."]}),`
`,(0,n.jsxs)(s.h4,{id:"resolution-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution-1",children:"#"}),"Resolution"]}),`
`,(0,n.jsx)(s.p,{children:"Choose the fix that fits your device:"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["If the entity represents the main function of a device, such as the switch of a smart plug, ",(0,n.jsx)(s.a,{href:"#renaming-a-device",children:"rename the device"})," and turn on ",(0,n.jsx)(s.strong,{children:"Main entity of the device"})," for the entity."]}),`
`,(0,n.jsxs)(s.li,{children:["If the device is named after its hardware, such as ",(0,n.jsx)(s.code,{children:"athom_sw04_01"}),", ",(0,n.jsx)(s.a,{href:"#renaming-a-device",children:"rename the device"})," to a name that helps you identify it."]}),`
`,(0,n.jsxs)(s.li,{children:["If the entity measures or controls something in a different area than its device, such as a channel of a multi-channel relay in your fuse box, ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/organizing/areas/index.html#to-assign-an-entity-to-a-different-area-than-its-device",children:"assign the entity its own area"}),". The device name is then left out."]}),`
`,(0,n.jsxs)(s.li,{children:["If you only want a shorter name on one dashboard card, ",(0,n.jsx)(s.a,{href:"/home-assistant/dashboards/naming/index.html",children:"set the name on the card"}),". The entity name stays the same everywhere else."]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"在 YAML 中通过 `customize` 设置的 `friendly_name` 未显示"}),`
`,(0,n.jsxs)(s.h3,{id:"symptom-2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#symptom-2",children:"#"}),"Symptom"]}),`
`,(0,n.jsxs)(s.p,{children:["You set a ",(0,n.jsx)(s.code,{children:"friendly_name"})," for an entity with ",(0,n.jsx)(s.code,{children:"customize"})," in your ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," file, but dashboards show a different name."]}),`
`,(0,n.jsxs)(s.h4,{id:"description-2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description-2",children:"#"}),"Description"]}),`
`,(0,n.jsxs)(s.p,{children:["If an entity has a unique ID, Home Assistant shows the name from the entity settings instead of the ",(0,n.jsx)(s.code,{children:"friendly_name"})," from ",(0,n.jsx)(s.code,{children:"customize"}),`.
The UI only shows the `,(0,n.jsx)(s.code,{children:"friendly_name"}),` for entities without a unique ID, which you can't rename in the UI.
Templates that read the `,(0,n.jsx)(s.code,{children:"friendly_name"})," attribute still get the value from ",(0,n.jsx)(s.code,{children:"customize"}),"."]}),`
`,(0,n.jsxs)(s.h4,{id:"resolution-2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution-2",children:"#"}),"Resolution"]}),`
`,(0,n.jsxs)(s.p,{children:["Rename the entity in the UI, as described in ",(0,n.jsx)(s.a,{href:"#changing-the-attributes-of-an-entity",children:"Changing the attributes of an entity"}),`.
Enter only the entity name, without the device name.`]}),`
`]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Fconfiguration%2Fcustomizing-entities.md"]={toc:[{id:"关于实体命名及相关元素的建议",text:"关于实体命名及相关元素的建议",depth:2},{id:"更改实体的属性",text:"更改实体的属性",depth:2},{id:"重命名设备",text:"重命名设备",depth:2},{id:"隐藏的实体",text:"隐藏的实体",depth:2},{id:"隐藏与禁用实体的对比",text:"隐藏与禁用实体的对比",depth:2},{id:"隐藏实体",text:"隐藏实体",depth:2},{id:"禁用或启用实体",text:"禁用或启用实体",depth:2},{id:"更改新实体的实体-id-格式",text:"更改新实体的实体 ID 格式",depth:2},{id:"customizing-an-entity-in-yaml",text:"Customizing an entity in YAML",depth:2},{id:"父设备和子设备",text:"父设备和子设备",depth:2},{id:"troubleshooting",text:"Troubleshooting",depth:2},{id:"symptom",text:"Symptom",depth:3},{id:"description",text:"Description",depth:4},{id:"resolution",text:"Resolution",depth:4},{id:"symptom-1",text:"Symptom",depth:3},{id:"description-1",text:"Description",depth:4},{id:"resolution-1",text:"Resolution",depth:4},{id:"symptom-2",text:"Symptom",depth:3},{id:"description-2",text:"Description",depth:4},{id:"resolution-2",text:"Resolution",depth:4}],title:"自定义实体",headingTitle:"自定义实体",frontmatter:{title:"自定义实体",description:"重命名或隐藏实体，选择新实体 ID 的生成方式，以及更改实体图标或其他属性。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/dashboards/naming/"},{title:"实体和卡片命名"},{docs:"/integrations/homeassistant/"},{docs:"/docs/configuration/"},{title:"configuration.yaml 文件"},{docs:"/docs/configuration/troubleshooting/"},{docs:"/docs/organizing/labels/"}],search:!1},description:"重命名或隐藏实体，选择新实体 ID 的生成方式，以及更改实体图标或其他属性。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:h})}}]);