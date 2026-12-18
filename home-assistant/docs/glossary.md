> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 术语表

Home Assistant 有自己的一套词汇。其中大部分在日常使用中都会出现：集成、实体、设备、自动化、仪表盘。本页面是一个快速参考，说明每个术语的含义以及各部分如何协同工作。当您在文档或用户界面中看到不认识的术语时，可以回到这里查阅。

## ACTION

***

### Action

动作让 Home Assistant 执行某个操作，例如打开灯、发送通知或激活场景。自动化和脚本会运行一系列动作。仪表盘卡片也可以在您点击时执行动作。这是多种[仪表盘动作](/home-assistant/dashboards/actions/index.md)之一，其他动作还包括打开另一个仪表盘等。事件则不同：事件告诉您某件事情发生了。更多信息请参阅[事件与动作](/home-assistant/docs/configuration/events/index.md#events-and-actions)。

[了解更多：_Action_](/home-assistant/docs/automation/action/index.md)

## ACTOR

***

### Actor

在系统中接收控制信号并执行动作的实体。

## AI APP

***

### AI app

通过 Model Context Protocol 集成连接到 Home Assistant 的第三方软件。
AI 应用可以使用您允许的 AI 工具。

[了解更多：_AI app_](/home-assistant/integrations/mcp_server/index.md)

## AI TOOL

***

### AI tool

对话代理和 AI 应用可用来读取信息、控制实体或管理 Home Assistant 的功能。
AI 工具按集合分组。每个集合提供不同的功能。有些集合仅对管理员可用。

[了解更多：_AI tool_](/home-assistant/integrations/llm/index.md)

## ANY

***

### any

一种灵活的类型，可以是字符串、数字、列表或任何其他类型。当函数或过滤器可处理多种类型，且实际结果取决于传入内容时使用。

## APP

***

### App

应用（App），以前称为加载项（add-on），是可以安装在 Home Assistant OS 上的额外独立第三方软件包。这些应用大多可以通过集成接入 Home Assistant。应用的例子有：MQTT 代理、数据库服务或文件服务器。

[了解更多：_App_](/home-assistant/getting-started/concepts-terminology/index.md#apps)

## AREA

***

### Area

Home Assistant 中的区域是设备和实体的[逻辑分组](/home-assistant/docs/organizing/index.md)，代表您家中的一个房间或空间，例如客厅、厨房或车库。区域让您可以一次性对整组设备进行操作，例如关闭客厅的所有灯。它们还为语音助手提供上下文，以理解诸如“打开厨房的灯”之类的命令。区域可以分配给楼层，并用于自动化、脚本以及仪表盘卡片，例如[区域卡片](/home-assistant/dashboards/area/index.md)。

[了解更多：_Area_](/home-assistant/docs/organizing/areas/index.md)

## ASSIST

***

### Assist

Home Assistant 内置的语音助手。
您可以通过在 Home Assistant 网页界面和 Home Assistant Companion 应用中说话或输入来使用 Assist。您也可以通过语音卫星设备进行对话来使用它。您可以设置多个助手，每个助手都有自己的语言和对话代理。

[了解更多：_Assist_](/home-assistant/voice_control/index.md)

## ASSISTANT

***

### Assistant

Assist 的一种配置，拥有自己的名称、语言和对话代理。
助手还可以使用语音转文本（speech-to-text）来理解口头命令，并使用文本转语音（text-to-speech）进行语音回复。

## AUTOMATION

***

### Automation

自动化以“当触发器发生时执行动作”的方式，将一个或多个触发器连接到一个或多个动作，并带有可选的附加条件。例如，一个自动化可以将触发器“日落”连接到动作“打开灯”，但仅当满足条件“有人在家”时才执行。针对常见用例的预制自动化可通过[蓝图功能](/home-assistant/docs/automation/using_blueprints/index.md)获取。

[了解更多：_Automation_](/home-assistant/docs/automation/index.md)

## BACKUP

***

### Backup

Home Assistant 内置了创建包含配置副本文件的功能。这可用于恢复您的 Home Assistant 以及迁移到新系统。备份功能适用于所有[安装类型](/home-assistant/installation/index.md#about-installation-types)。

[了解更多：_Backup_](/home-assistant/common-tasks/general/backups/index.md)

## BINARY SENSOR

***

### Binary sensor

二进制传感器是一种报告两个互斥状态（开或关）之一的实体。设备类别决定了这些状态在界面中的标注方式。例如，门显示为打开/关闭，运动显示为检测到/无异常。

[了解更多：_Binary sensor_](/home-assistant/integrations/binary_sensor.md)

## BLUEPRINT

***

### Blueprint

蓝图是一种[脚本](/home-assistant/getting-started/concepts-terminology/index.md#scripts)、[自动化](/home-assistant/getting-started/concepts-terminology/index.md#automation)或[模板](/home-assistant/integrations/template/index.md)实体配置，其中某些部分被标记为可配置。这使您可以基于同一蓝图创建多个脚本、自动化或模板实体，每个实体都有自己特定的配置设置。蓝图由社区在论坛的[蓝图交流区](https://community.home-assistant.io/c/53)分享。

[了解更多：_Blueprint_](/home-assistant/docs/blueprint/index.md)

## BOOLEAN

***

### boolean

一种取值为 true 或 false 的值。用于开/关状态、是/否条件以及类似的二元选择。

## BUTTON

***

### Button

按钮实体就像一个物理按钮：按下它可以让某件事发生，例如重启设备或触发自动化。按钮没有 `on` 或 `off` 状态，但它会记住上次被按下的时间。这让你可以查看它上次被使用的时间，并设置基于时间的条件，例如仅在过去一分钟内未按下按钮时才运行自动化。

[了解更多：_Button_](/home-assistant/integrations/button.md)

## CALENDAR ENTITY

***

### Calendar entity

日历实体表示来自本地或外部日历源的事件日程。它可用于根据事件的开始或结束触发自动化、响应偏移量（例如提前 15 分钟），或通过服务获取事件详情。

[了解更多：_Calendar entity_](/home-assistant/integrations/calendar.md)

## CATEGORY

***

### Category

类别是一种组织工具，允许在表格中对项目进行[分组](/home-assistant/docs/organizing/index.md)。与标签类似，类别允许不考虑项目的物理位置进行分组。例如，在自动化页面上，你可以创建“通知”或“NFC 标签”等类别，以分组或筛选的方式查看你的自动化。类别对于每个表格是唯一的。自动化页面的类别可以与场景、脚本或辅助元素设置页面的类别不同。

[了解更多：_Category_](/home-assistant/docs/organizing/categories/index.md)

## CLIMATE

***

### Climate

气候（Climate）实体允许你控制和监控 HVAC（供暖、通风和空调）设备以及恒温器。

[了解更多：_Climate_](/home-assistant/integrations/climate.md)

## CLOUD-INDEPENDENT

***

### Cloud-independent

Home Assistant 不依赖云端，这意味着它无需互联网连接或厂商云账户即可保持您的智能家居正常运行。使用 Zigbee、Z-Wave、Matter、Thread 和 ESPHome 等本地协议通信的设备，即使在断网或制造商关闭其云服务的情况下也能继续工作。可选的云功能（例如 [Home Assistant Link](https://www.nabucasa.com)）可以在其之上添加，但您智能家居的核心仍保留在您自己的硬件上。

## COMMISSIONING

***

### Commissioning

在 Matter 设备的语境中，_调试配网（commissioning）_&#x662F;将设备添加到 Matter 控制器的过程。它相当于 Zigbee 或 Z-Wave 中的设备配对。调试配网通过扫描二维码或手动输入代码来完成。该代码印在设备或其包装上。代码包含设备的相关信息，例如其类型、制造商和序列号。控制器使用这些信息来识别设备，并下载控制该设备所需的信息。例如，控制器会下载设备的功能，如支持的命令和可用的属性。控制器还会下载设备的配置，例如设备的名称和位置。

[了解更多：_Commissioning_](/home-assistant/integrations/matter/index.md)

## COMPONENT

***

### Component

更广为人知的名称是：集成。集成以前被称为组件。

## CONDITION

***

### Condition

条件用于检查某一时刻某事是否为真，例如门是否已关闭。你可以在自动化和脚本中使用条件。如果条件不满足，则同一序列中位于其后的动作不会运行。在自动化或脚本的顶层，这会停止该自动化或脚本。

[了解更多：_Condition_](/home-assistant/docs/automation/condition/index.md)

## CONFIGURATION FILE

***

### Configuration file

configuration.yaml 文件是 Home Assistant 的主配置文件。它列出了要加载的集成及其具体配置。在某些情况下，需要直接在 configuration.yaml 文件中手动编辑配置。大多数集成可以在 UI 中进行配置。

[了解更多：_Configuration file_](/home-assistant/docs/configuration/index.md)

## CONVERSATION AGENT

***

### Conversation agent

Home Assistant 用来理解请求并决定做什么的软件。Home Assistant 内置了一个对话代理。集成可以添加其他对话代理，包括使用 AI 的对话代理。使用 AI 的对话代理还可以使用 AI 工具。每个助手都使用一个对话代理。

[了解更多：_Conversation agent_](/home-assistant/integrations/conversation/index.md)

## COVER

***

### Cover

卷帘（Cover）是指百叶窗、车库门等可以打开和关闭、并可选择设置到特定位置的设备。

[了解更多：_Cover_](/home-assistant/integrations/cover.md)

## CUSTOM INTEGRATION

***

### Custom integration

自定义集成（Custom integration）是由 Home Assistant 社区成员创建并发布供他人自行承担风险使用的集成。你可以从 Marketplace 安装自定义集成。自定义集成不受 Home Assistant 项目支持。它们未经 Home Assistant 开发团队审核或测试，因此可能会对你的 Home Assistant 实例的稳定性产生负面影响。自定义集成的一个例子是 [Spook](https://spook.boo/) 集成。

[了解更多：_Custom integration_](/home-assistant/integrations/marketplace/index.md)

## CUSTOMIZE

***

### Customize

自定义（Customization）允许你在配置中覆盖设备的默认参数。

## DATETIME

***

### datetime

表示特定时刻的值，包括日期、时间和时区。例如 2026-04-05 14:30:00+00:00。用于时间戳、调度和基于时间的计算。

## DEVICE

***

### Device

设备（Device）是一个模型，表示包含实体的物理或逻辑单元。**作为物理单元的设备示例** 一个名为“咖啡机”的智能插座，提供 2 个实体：一个用于开关电源的 `switch` 实体（“咖啡机电源开关”）和一个用于电量监测的 `sensor` 实体（“咖啡机功率传感器”）。**作为逻辑单元的设备示例** 一个带有 4 个房间传感器的 ecobee 温控器。在 Home Assistant 中，该温控器被视为 5 个设备：1 个温控器设备（含 4 个传感器），以及每个房间传感器各 1 个设备。每个设备可以位于不同的区域，并且在该区域内可能有多个输入或输出。设备具有诸如 ID、制造商、名称、型号、硬件版本、固件版本、连接方式等属性。

## DEVICE TRACKER

***

### Device tracker

设备跟踪器用于跟踪设备的存在状态或位置。

[了解更多：_Device tracker_](/home-assistant/integrations/device_tracker.md)

## DIAGNOSTICS

***

### Diagnostics

诊断集成提供了一种从设备或集成下载诊断数据的方式，以便在问题报告中共享。在报告问题时共享诊断数据可以让开发者更快地诊断并修复您报告的问题。

[了解更多：_Diagnostics_](/home-assistant/integrations/diagnostics.md)

## DISCOVERY

***

### Discovery

发现是指在发现 zeroconf/mDNS 和 uPnP 设备后自动进行设置。

## DOMAIN

***

### Domain

Home Assistant 中的每个集成都有一个唯一标识符：域名（domain）。Home Assistant 中所有可用的实体和动作都由集成提供，因此都属于某个域名。实体或动作的第一部分（`.` 之前）显示它们所属的域名。例如 `light.kitchen` 是 [light 集成](/home-assistant/integrations/light.md) 的 `light` 域名下的一个实体，而 `hue.activate_scene` 是 `hue` 域名下的 `activate_scene` 动作，该域名属于 [Hue 集成](/home-assistant/integrations/hue.md)。

## ENTITY

***

### Entity

实体表示 Home Assistant 中的传感器、执行器或功能。
实体用于监测物理属性或控制其他
实体。实体通常是设备或服务的一部分。实体具有
状态。**作为设备一部分的实体示例** 一个温湿度一体的传感器设备提供两个传感器实体。一个用于温度
（例如 `sensor.temperature`，状态为 `21.0`，单位为 `°C`），另一个用于湿度
（例如 `sensor.humidity`，状态为 `65.4`，单位为 `%`）。**作为服务一部分的实体示例** 一个天气服务提供 3
个实体：风速、气压和臭氧水平。**用于控制的实体示例** 一个在温度超过
30 °C 时开启的风扇。对于常见集成（如灯、开关、摄像头、传感器、风扇或吸尘器），有标准化的实体类型。有些实体不属于设备或服务。独立实体的示例包括自动化、
脚本、场景实体和辅助元素实体（如输入辅助元素）。实体的多数
属性与状态相关。实体具有可选
属性，例如友好名称、测量单位，以及可在前端显示的图标或图片。

[了解更多：_Entity_](/home-assistant/docs/configuration/entities_domains/index.md)

## EVENT

***

### Event

每当 Home Assistant 中发生某些事情时，就会触发一个事件。例如，当实体的状态发生变化、执行诸如 `light.turn_on` 之类的动作，或 Home Assistant 启动时，都会触发不同类型的事件。所有实体都会产生状态变化事件。每当实体的状态或属性发生变化时，就会产生一个状态变化事件。事件可用于触发自动化。例如，当某个房间中的灯打开时，你可以触发自动化来打开该房间的扬声器。

[了解更多：_Event_](/home-assistant/docs/configuration/events/index.md)

## EVENT ENTITY

***

### Event entity

事件实体表示一个没有持续状态的瞬时发生的事件，例如，当你按下门铃或遥控器上的按钮时。事件实体不保存诸如开或关之类的状态，而是记录最后一次检测到事件的时间及其事件类型，例如单击或长按。

[了解更多：_Event entity_](/home-assistant/integrations/event/index.md)

## FLOAT

***

### float

可以带有小数位的数字，例如 21.5 或 3.14。用于温度、百分比以及其他需要精度的测量值。

## FLOOR

***

### Floor

Home Assistant 中的楼层是对区域的[逻辑分组](/home-assistant/docs/organizing/index.md)，用于对应你家中的实际楼层。设备与实体不分配给楼层，而是分配给区域。楼层具有以下属性：楼层 ID、名称、别名（供语音助手使用）、图标和楼层级别。其中一些属性是可选的。级别编号可以为负数，以表示地下室以下的楼层。楼层可以在自动化和脚本中用作动作的目标。例如，在你上床睡觉时关闭楼下所有灯。

[了解更多：_Floor_](/home-assistant/docs/organizing/floors/index.md)

## FRONTEND

***

### Frontend

前端是用户界面的必要组件，也是你定义主题的地方。

[了解更多：_Frontend_](/home-assistant/integrations/frontend/index.md)

## GROUP

***

### Group

分组是将你的实体组织成单一单元的一种方式。

[了解更多：_Group_](/home-assistant/integrations/group/index.md)

## HASS

***

### HASS

HASS 是 Home Assistant 过去常用的缩写。该缩写现已不再被积极使用。建议使用全称 "Home Assistant" 而非缩写。

## HASSOS

***

### HassOS

Home Assistant Operating System 的另一个名称

[了解更多：_HassOS_](/hassio/installation/)

## HELPER

***

### Helper

辅助元素是你在 Home Assistant 中创建的虚拟实体。它不由物理设备支持。辅助元素存储数值、跟踪状态，或执行你的自动化和仪表盘所需的计算。一些辅助元素包括开关、数字滑块、下拉列表、文本字段、日期/时间选择器、计数器、计时器和日程。其他辅助元素的值来自其他实体。例如，计算最小值或最大值、跟踪趋势、测量公用事业消耗，或应用过滤器。根据类型，你可以在 **设置** > **设备与服务** > **辅助元素** 中创建辅助元素，或通过 YAML 配置创建。辅助元素显示为普通实体，可用于自动化、条件、仪表盘和模板。

[了解更多：_Helper_](/home-assistant/docs/configuration/helpers/index.md)

## HOME ASSISTANT COMPANION APP

***

### Home Assistant Companion app

适用于 Android 和 Apple 设备的官方 Home Assistant 应用。在手机、平板电脑和 Mac 上，它像浏览器一样显示你的 Home Assistant 界面。它还可以将设备传感器的数据共享给 Home Assistant，并接收通知。Home Assistant Companion 应用还可在智能手表和汽车上使用，支持 Android Auto、Android Automotive OS 或 Apple CarPlay。

[了解更多：_Home Assistant Companion app_](https://companion.home-assistant.io/)

## HOME ASSISTANT CONTAINER

***

### Home Assistant Container

Home Assistant Container 是 Home Assistant Core 的独立基于容器的安装方式。可以使用任何 [OCI](https://opencontainers.org/) 兼容的运行时，但文档主要关注 Docker。

[了解更多：_Home Assistant Container_](/home-assistant/installation/index.md#about-installation-types)

## HOME ASSISTANT CORE

***

### Home Assistant Core

Home Assistant Core 是 Home Assistant 核心的 Python 程序。它是所有安装类型的一部分。它可以独立安装（无需 Home Assistant Supervisor），使用 Docker 作为容器运行（这通常被称为 Home Assistant Container 安装类型）。在开发时，Core 也可以在虚拟环境中运行（以前称为 Home Assistant Core 安装类型）。对于生产环境部署，[Home Assistant Core 安装类型已被弃用](https://www.home-assistant.io/blog/2025/05/22/deprecating-core-and-supervised-installation-methods-and-32-bit-systems/)。

## HOME ASSISTANT OPERATING SYSTEM

***

### Home Assistant Operating System

Home Assistant OS，即 Home Assistant 操作系统，是一个嵌入式、精简的操作系统，旨在单板计算机（如 Raspberry Pi）或虚拟机上运行 Home Assistant 生态系统。它包含 Home Assistant Core 和 Home Assistant Supervisor，并支持应用程序。Home Assistant Supervisor 会使其保持最新，让您无需自行管理操作系统。对于大多数用户来说，Home Assistant 操作系统是推荐的安装类型。

## HOME ASSISTANT SUPERVISED

***

### Home Assistant Supervised

Home Assistant Supervised 安装类型是一个由完整 UI 管理的家居自动化生态系统，它运行 Home Assistant Core 程序、Home Assistant Supervisor 和应用。它预装在 Home Assistant OS 上，但也可以独立安装在 Debian Linux 系统上。它使用 Docker，由 Home Assistant Supervisor 管理。[Home Assistant Supervised 安装类型已被弃用](https://www.home-assistant.io/blog/2025/05/22/deprecating-core-and-supervised-installation-methods-and-32-bit-systems/)。

## HOME ASSISTANT SUPERVISOR

***

### Home Assistant Supervisor

Home Assistant Supervisor 是一个管理 Home Assistant 安装的程序，负责安装和更新 Home Assistant、应用程序、其自身，以及（如果使用的话）更新 Home Assistant 操作系统。

## HOST

***

### Host

一种可以在网络上与其他设备通信的设备。在设置和配置过程中，要求输入 **Host**（主机）的输入项通常指设备的网络地址，以便 Home Assistant 可以尝试连接到它。它可以是主机名、URL、IP 地址或其他类型的网络标识符。如果您不知道设备的主机名或 IP 地址，可以在路由器的网页界面中找到。例如，如果您的设备通过无线方式连接，路由器中会有一个页面列出所有连接到您网络的设备。该页面的具体位置取决于您的路由器，可能在 **Network**（网络）> **Wireless**（无线）下。

[了解更多：_Host_](https://en.wikipedia.org/wiki/Host_\(network\))

## IMAGE

***

### Image

图像集成允许其他集成显示静态图像。

[了解更多：_Image_](/home-assistant/integrations/image.md)

## INTEGER

***

### integer

没有小数位的整数，例如 1、42 或 -5。用于计数、索引和整数值。

## INTEGRATION

***

### Integration

集成将 Home Assistant 与设备、服务等连接和整合起来。它们包含处理厂商和设备特定实现的全部逻辑，例如身份验证或特定协议。集成以标准化的方式将这些设备特定的元素引入 Home Assistant。例如，[Hue](/home-assistant/integrations/hue.md) 集成将 Philips Hue 桥接器及其连接的灯泡整合到 Home Assistant 中，使它们成为你可以控制的 Home Assistant 灯光实体。

[了解更多：_Integration_](/home-assistant/getting-started/concepts-terminology/index.md#integrations)

## INTENT

***

### Intent

意图（Intent）是与语音助手一起使用的术语。意图是 Home Assistant 从你的语音或文本话语中提取命令后，认为你想要它执行的操作。目前，开箱即支持以下意图：HassTurnOn、HassTurnOff、HassGetState 和 HassLightSet。这些意图允许你打开或关闭设备、查询状态，或更改灯光的亮度和颜色。

[了解更多：_Intent_](https://contributors.home-assistant.io/core/internals/built-in-intents/)

## ITERABLE

***

### iterable

由 map、select 或 selectattr 等过滤器生成的一系列值。你只能遍历它一次。若要复用它或将其作为列表处理，可在链的末尾应用 `| list`。

## LABEL

***

### Label

Home Assistant 中的标签允许[分组](/home-assistant/docs/organizing/index.md)元素，而不受其物理位置或类型的限制。标签可以分配给区域、设备、实体、自动化、场景、脚本和辅助元素。标签可以在自动化和脚本中用作动作的目标。标签还可用于过滤数据。例如，您可以过滤设备列表，仅显示带有 `heavy energy usage` 标签的设备，或者在太阳能不足时关闭这些设备。

[了解更多：_Label_](/home-assistant/docs/organizing/labels/index.md)

## LIGHT

***

### Light

灯具有可控制的亮度，还可以选择支持色温或 RGB 颜色控制。

[了解更多：_Light_](/home-assistant/integrations/light.md)

## LIST

***

### list

一组有序的值，例如实体 ID 列表或数字列表。在模板中使用方括号书写，例如 \[1, 2, 3]。

## LOCAL CONTROL

***

### Local control

本地控制是指 Home Assistant 通过您自己的网络直接与设备通信，而无需先将命令发送到厂商的云端。本地控制让您的智能家居更快速，将数据保留在您自己的硬件上，并且在断网时仍能正常工作。Home Assistant 中的许多集成开箱即用即支持本地控制，包括 Zigbee、Z-Wave、Matter、Thread 和 ESPHome 设备的集成。

## LONG-TERM STATISTICS

***

### Long-term statistics

Home Assistant 会为具有状态类别（如 measurement、total 或 total increasing）的传感器保存统计数据。每 5 分钟保存一次短期统计数据，默认在 10 天后删除。每小时保存一次长期统计数据，这些数据不会被自动删除。能源仪表盘和统计卡片会使用这些数据。

[了解更多：_Long-term statistics_](/home-assistant/docs/configuration/long-term-statistics/index.md)

## LOVELACE

***

### Lovelace

Lovelace 是现在被称为 [Home Assistant 仪表盘](/home-assistant/dashboards.md)的用户界面的原始代号。

## MATTER

***

### Matter

Matter 是一个开源标准，定义了如何在 Wi-Fi 或 Thread 网络上控制智能家居设备。该标准旨在提高安全性，并使设备能够跨厂商互操作，取代智能家居生态系统的专有协议。与其他标准不同，Matter 允许将同一设备接入多个控制器。例如，您可以同时将一个灯添加到 Google Home、Apple Home 和 Home Assistant。桥接设备可用于连接运行其他智能家居技术（如 Zigbee 或 Z-Wave）的设备。

[了解更多：_Matter_](/home-assistant/integrations/matter.md)

## MORE INFO DIALOG

***

### More info dialog

一个显示单个实体信息的对话框。当您在实体列表或仪表盘中选择一个实体时打开。它显示实体的状态。根据实体的不同，它还会显示控件、历史图表，或两者兼有。标题栏显示实体的名称，以及其所属的区域和设备（如果有的话）。

## NOTIFICATION

***

### Notification

您可以使用通知向设备发送消息、图片等内容。

[了解更多：_Notification_](/home-assistant/integrations/index.md#notifications)

## PACKAGE

***

### Package

软件包允许你将不同的组件配置捆绑在一起。

[了解更多：_Package_](/home-assistant/docs/configuration/packages/index.md)

## PLATFORM

***

### Platform

平台是某些集成提供的构建模块，供其他集成使用。例如，[Light](/home-assistant/integrations/light.md) 集成提供了 `light platform`，所有提供 `light` 实体的集成都会使用它，例如 [Hue](/home-assistant/integrations/hue.md)。

[了解更多：_Platform_](/home-assistant/docs/configuration/platform_options/index.md)

## POLLING

***

### Polling

数据轮询是定期查询设备或服务以检查更新或获取数据的过程。通过定义自定义轮询间隔，你可以控制系统检查新数据的频率，这有助于优化性能并减少不必要的网络流量。

[了解更多：_Polling_](/home-assistant/common-tasks/general/index.md#defining-a-custom-polling-interval)

## RELOAD

***

### Reload

应用对 Home Assistant 配置文件所做的更改。更改通常会自动更新。但是，在前端之外所做的更改不会反映到 Home Assistant 中，需要重新加载。要重新加载，请前往 **设置** > **系统**，选择右上角的电源图标，然后选择 **快速重新加载**。若只需重新加载部分内容，请前往 **设置** > **工具** > **YAML**。

[了解更多：_Reload_](/home-assistant/common-tasks/general/restarting/index.md#reloading-the-yaml-configuration)

## SCENE

***

### Scene

场景用于捕获您希望某些实体处于的状态。例如，一个场景可以指定灯 A 应该打开，而灯 B 应该是亮红色。

[了解更多：_Scene_](/home-assistant/integrations/scene/index.md)

## SCRIPT

***

### Script

脚本是一组已保存的步骤列表，在您启动它时运行，例如从仪表盘、通过 Assist 或从自动化中启动。与自动化不同，脚本没有触发器，因此不会自行启动。

[了解更多：_Script_](/home-assistant/docs/script/index.md)

## SELECTOR

***

### Selector

选择器是用户界面的组件。例如，某些选择器可以显示一个开关按钮来打开或关闭某个东西，而另一些选择器可以过滤设备列表，只显示具有运动感应能力的设备。

[了解更多：_Selector_](/home-assistant/docs/blueprint/selectors/index.md)

## SENSOR

***

### Sensor

传感器返回关于某个事物的信息，例如水箱中的水位。

[了解更多：_Sensor_](/home-assistant/integrations/sensor/index.md)

## SERVICE

***

### Service

> - 表示某个并不附带硬件事物的实体的条目。服务可以代表在线提供商、某个程序， 或 Home Assistant 自行计算出的值。集成页面也将该术语用于每次设置仅提供一项服务的集成。 在 Home Assistant 2024.8 之前，动作曾被称为服务。

[了解更多：_Service_](/home-assistant/getting-started/concepts-terminology/index.md#devices-and-services)

## SPEECH-TO-TEXT

***

### Speech-to-text

将语音转换为文本的技术。Assist 在与你对话时使用语音转文本。集成提供语音转文本功能，有些在本地运行，有些在云端运行。

[了解更多：_Speech-to-text_](/home-assistant/integrations/stt/index.md)

## STATE

***

### State

状态保存实体的相关信息。例如，灯是开还是关、当前温度或已使用的能量。状态对象存储与状态相关的 3 个时间戳：`last_updated`、`last_changed` 和 `last_reported`。每个实体恰好有一个状态，且状态一次只保存一个值。不过，实体可以存储与该状态相关的属性。例如，灯的状态为 _on_，相关的状态属性可以是当前的亮度和颜色值。要在状态变化时启动自动化，请使用 [**状态变化**触发器](/home-assistant/triggers/state/index.md)。当前状态可用于条件判断。

[了解更多：_State_](/home-assistant/docs/configuration/state_object/index.md)

## STATE OBJECT

***

### State object

状态对象是实体在特定时刻的状态及其他数据的记录。它包含状态、属性、实体 ID、三个时间戳和上下文。关于实体的其他信息（如其设备和区域）不属于状态对象。模板、自动化和前端可以访问状态对象。

[了解更多：_State object_](/home-assistant/docs/configuration/state_object/index.md)

## STRING

***

### string

一段文本，例如名称、消息或实体 ID。在模板中，字符串需要用引号包裹，例如 "living_room" 或 "lights are on"。

## SWITCH

***

### Switch

开关是具有两种可选状态的设备，例如打开或关闭插座。

[了解更多：_Switch_](/home-assistant/integrations/switch/index.md)

## TEMPLATE

***

### Template

模板是一种自动化定义，可以包含用于动作的变量或来自触发器值的数据。这使自动化能够生成动态动作。

[了解更多：_Template_](/home-assistant/docs/automation/trigger-data/index.md)

## TEMPLATE FILTER

***

### template filter

模板过滤器使用管道（|）运算符来转换值。它接收左侧的值并返回修改后的结果。例如，states("sensor.temperature") | float 将状态转换为数字。

[了解更多：_template filter_](/home-assistant/template-functions/index.md)

## TEMPLATE FUNCTION

***

### template function

模板函数通过名称加括号调用，例如 states("sensor.temperature") 或 now()。它以参数形式接收输入值并返回结果。

[了解更多：_template function_](/home-assistant/template-functions/index.md)

## TEMPLATE TEST

***

### template test

模板测试使用 "is" 关键字检查条件并返回 true 或 false。例如，value is number 检查一个值是否为数字。

[了解更多：_template test_](/home-assistant/template-functions/index.md)

## TEXT-TO-SPEECH

***

### Text-to-speech

将文本转换为语音的技术。Assist 使用文本转语音进行语音回复。Home Assistant 也可以使用它在媒体播放器和语音卫星设备上进行播报。集成提供文本转语音功能。有些在本地运行，有些在云端运行。

[了解更多：_Text-to-speech_](/home-assistant/integrations/tts/index.md)

## THREAD

***

### Thread

Thread 是一种专为智能家居应用设计的低功耗网状网络标准。它是一种定义设备如何通信的协议。_网&#x72B6;_&#x62D3;扑意味着设备可以直接相互通信，而无需先经过中央控制器。Thread 使用与 Zigbee 相同的射频（RF）技术，但提供类似 Wi-Fi 的 IP 连接。与 Zigbee 不同，Thread 并不规定如何控制设备。支持 Thread 的设备如何受控由更高层级的协议（如 HomeKit 或 Matter）规定。

[了解更多：_Thread_](/home-assistant/integrations/thread/index.md)

## THREAD BORDER ROUTER

***

### Thread border router

Thread 边界路由器在您的本地网络和 Thread 网络之间转发数据包。这使得 Thread 网络中的智能家居设备能够与本地网络中支持 IPv6 的设备进行通信。Thread 边界路由器通过 Wi-Fi 或以太网连接到您的网络，并使用其射频（RF）无线电与 Thread 网状网络通信。在 Matter 的情况下，转发的数据是加密的。Thread 边界路由器的示例包括 Nest Hub（第 2 代）、HomePod mini，以及 Home Assistant Connect ZBT-2 配合 OpenThread Border Router 应用。

[了解更多：_Thread border router_](/home-assistant/connectivity/thread/index.md#about-thread-border-routers)

## TRIGGER

***

### Trigger

触发器是自动化的一个组成部分，当特定事件发生时使自动化启动，例如，日落时、门打开时，或按钮被按下时。

[了解更多：_Trigger_](/home-assistant/docs/automation/trigger/index.md)

## UPDATE

***

### Update

更新实体是一种指示设备或服务是否有可用更新的实体。这可以是任何更新，无论是灯泡或路由器等设备的固件更新，还是应用或容器的软件更新。

[了解更多：_Update_](/home-assistant/integrations/update.md)

## VALVE

***

### Valve

阀门是用于控制液体和气体流动的设备。Home Assistant 中的所有阀门都可以打开和关闭。有些阀门还可以设置到特定位置。

[了解更多：_Valve_](/home-assistant/integrations/valve.md)

## VARIABLES

***

### Variables

变量用于在内存中存储值，例如可以在脚本中进行处理。

[了解更多：_Variables_](/home-assistant/building-blocks/variables/index.md)

## VOICE SATELLITE

***

### Voice satellite

一种带有麦克风的独立设备，用于与 Assist 对话。
有些语音卫星还配有扬声器，用于播放 Assist 的回复。与浏览器或 Home Assistant Companion 应用不同，语音卫星不会登录到用户账户。这意味着 Home Assistant 无法分辨是谁在说话。每个语音卫星至少使用一个助手。

## YAML

***

### YAML

YAML 是一种人类可读的数据序列化语言。它用于以结构化格式存储和传输数据。在 Home Assistant 中，YAML 用于配置，例如在 `configuration.yaml` 或 `automations.yaml` 文件中。

[了解更多：_YAML_](/home-assistant/docs/configuration/yaml/index.md)

## ZONE

***

### Zone

区域（Zone）允许您在地图上指定特定区域。它们支持区域存在检测，并可用于自动化中。例如，在您离开家后启动吸尘器，或在离开办公室时启动家中的供暖。

[了解更多：_Zone_](/home-assistant/integrations/zone/index.md)
