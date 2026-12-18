> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 将你的电网接入 Home Assistant

能源管理的核心在于了解你消耗了多少能源、能源来自哪里以及去向何处。

几乎所有房屋都连接到电网，由电网提供家庭所需的能源。能源使用量由你的电表记录，并由你的能源供应商向你计费。能源价格可能因时段而异，或随市场价格波动。

<img src='/home-assistant/images/docs/energy/grid.png' alt='Graphic showing energy flowing from the grid to Home Assistant.' style='border: 0;box-shadow: none; display: block; max-height: 400px; margin: 0 auto;'>

## 费率

能源公司按一天中的不同时段划分能源价格的做法已变得很流行；这样做是为了激励消费者将用电需求转移到电网负载较低的时段。这些时段通常被称为高峰（Peak）和低谷（Off-Peak）。它们分别对应所有人都在用电的时段（高峰）和能源充足却无人使用的时段（低谷）。因此，高峰时段的能源比低谷时段更贵。

如果你想将能源使用量按多个费率拆分，请[阅读此文](/home-assistant/docs/energy/faq/index.md#split-consumption-by-tariffs)。

## 硬件

Home Assistant 需要知道流经你电表的能源总量。这些数据可以通过多种方式进行追踪。

### 连接到你的电表

获取这些数据的最佳方式是直接从位于房屋与电网之间的电表读取。在某些国家，这些电表包含标准化的本地读取信息的方式。

#### 通过 P1 端口连接

P1 端口是荷兰、比利时和卢森堡的一种标准化端口。P1 读取器可以连接到该端口并接收实时信息。

我们与创作者 [Marcel Zuidwijk](https://www.zuidwijk.com) 合作开发了 [SlimmeLezer+](https://www.zuidwijk.com/product/slimmelezer-plus/)。这是一款价格实惠的 P1 读取器，由 [ESPHome](https://esphome.io) 驱动，可以将这些信息无缝集成到 Home Assistant 中。它在其[网站](https://www.zuidwijk.com/product/slimmelezer-plus/)上销售，固件在 [GitHub](https://github.com/zuidwijk/dsmr) 上开源。

![Photo of SlimmeLezer attached to a smart electricity meter](/home-assistant/images/docs/energy/slimmelezer.jpg)

#### 通过 Zigbee Energy Profile 连接

Zigbee Energy Profile 是一种无线能源标准，用于提供有关用电量的实时信息。该标准在美国、英国、加拿大和澳大利亚的部分电表中可用。这不是 Home Assistant 所实现的“普通”Zigbee，而是需要特殊的认证硬件，并且通常需要由你的能源供应商来配置 Zigbee 连接。因此，如果你的能源供应商支持此功能，他们会提供一份当前支持的硬件列表。

[Rainforest Automation Eagle](/home-assistant/integrations/rainforest_eagle.md) 就是实现此标准的设备之一，它支持本地 API 并与 Home Assistant 兼容。

#### 通过脉冲计数器读取电表

许多电表（包括较旧的电表）都有一个 LED，每当有电能通过时就会闪烁。例如，每次闪烁代表 1/1000 千瓦时。通过监测闪烁之间的时间间隔，就可以确定能源消耗量。

我们开发了 [Home Assistant Glow](https://github.com/klaasnicolaas/home-assistant-glow)，这是一个由 ESPHome 的[脉冲计量传感器](https://esphome.io/components/sensor/pulse_meter/)驱动的开源解决方案。你只需将它放在电表活动 LED 的上方，它就能将你的用电量带入 Home Assistant。

![Photo of Home Assistant Glow attached to an electricity meter](/home-assistant/images/docs/energy/home-assistant-glow.jpg)

#### 通过 IEC62056-21 读取电表

IEC62056-21 是一种常见协议，不仅适用于电表。它使用红外端口读取数据。
[Aquaticus](https://github.com/aquaticus) 创建了一个用于读取这些数据的 [ESPHome 组件](https://community.home-assistant.io/t/555236)。[PiggyMeter](https://aquaticus.info/meter.html) 是一个完整的项目，便于安装。
![Photo of PiggyMeter attached to an electricity meter](https://aquaticus.info/_images/meter_and_probe.png)

#### 使用（Smart Message Language）接口

在德国等国家，通常使用 SML（Smart Message Language）。ESPHome 的 [SML (Smart Message Language)](https://esphome.io/components/sml/) 是集成它的一种方式。如果你更倾向于通过 MQTT 集成，[sml2mqtt](https://github.com/spacemanspiff2007/sml2mqtt) 是另一个开源选择。

#### 使用 AI-on-the-edge-device 读取电表

[AI-on-the-edge-device](https://github.com/jomjol/AI-on-the-edge-device) 是一个运行在 ESP32-CAM 上的项目，可以通过 MQTT 的 Home Assistant 发现功能完全集成到 Home Assistant 中。它将你的燃气/水/电表读数数字化，并以多种方式提供数据。

![Photo of the AI-on-the-edge-device Workflow](/home-assistant/images/docs/energy/ai-on-the-edge-device.jpg)

#### 通过 RTL-SDR 无线读取电表

在美国和加拿大，许多电表、燃气表和水表使用 [AMR（自动抄表）](https://en.wikipedia.org/wiki/Automatic_meter_reading) 或 [ERT（编码器收发器）](https://en.wikipedia.org/wiki/Encoder_receiver_transmitter) 协议以无线方式广播其读数。您可以使用廉价的 [RTL-SDR](https://en.wikipedia.org/wiki/RTL-SDR) USB 电视棒接收这些广播，并使用 [rtlamr](https://github.com/bemasher/rtlamr)（一种用于这些协议的开源接收器）进行解码。

社区项目 [rtlamr2mqtt](https://github.com/allangood/rtlamr2mqtt) 将此方案打包成一个 Home Assistant 附加组件，通过 MQTT 发现自动发布您的仪表读数，无需与仪表进行任何物理连接即可在 Home Assistant 中使用这些读数。

此方法适用于美国和加拿大公用事业公司普遍部署的许多 Itron、Badger 及其他兼容 AMR 的仪表，但兼容性因仪表型号和地区而异，且部分仪表使用加密。请查看 [rtlamr wiki](https://github.com/bemasher/rtlamr/wiki/Compatible-Meters)，确认您所用的具体仪表类型是否受支持。

### 使用 CT 钳形传感器

电流互感器（CT）夹钳传感器通过检测流过电线的电流来测量您的能源使用情况，从而可以计算出能源使用量。在 Home Assistant 中，我们支持现成的 CT 夹钳传感器，您也可以自己动手制作。

- 我们推荐的现成解决方案是 [Shelly EM](https://www.shelly.com/products/shelly-em-50a-clamp-1?tracking=A7FsiPIfUWsFpnfKHa8SRyUYLXjr2hPq)。该设备具有本地 API，更新会推送到 Home Assistant，并且拥有高质量的[集成](/home-assistant/integrations/shelly/index.md)。
- 您可以使用 ESPHome 的 [CT Clamp Current sensor](https://esphome.io/components/sensor/ct_clamp/) 或诸如 [ATM90E32](https://esphome.io/components/sensor/atm90e32/) 之类的电能计量传感器来自行构建。如果想走 DIY 路线，请查看 [digiblur 的这个视频](https://www.youtube.com/watch?v=n2XZzciz0s4)以入门。
- 使用 Raspberry Pi 时，您可以使用 LeChacal 推出的名为 [RPICT hats](https://lechacal.com/docs/RPICT/Raspberrypi_Current_and_Temperature_Sensor_Adaptor/) 的 CT 夹钳 HAT。它们可以堆叠使用，以扩展可监测的线路数量。它们还能为单相和三相装置提供有功功率、视在功率、无功功率以及功率因数。它们通过 MQTT 与 Home Assistant 集成。

_注意！安装 CT 夹钳传感器设备需要打开您的配电箱。这项工作应由熟悉电气线路的人员完成，在某些地区可能需要持证专业人员。您的合格安装人员会知道如何操作。_

_Disclaimer: Some links in this section are affiliate links._

**Using a dedicated energy meter**

A dedicated energy meter gives you the most accurate readings. Many energy meters also use a CT clamp, but because they measure the voltage and power factor in addition to the current, they can report the actual power and energy accurately. Many DIN-rail energy meters report cumulative energy (kWh) directly and can be integrated using [Modbus](/home-assistant/integrations/modbus/index.md) or [ESPHome](https://esphome.io/).

**Why a current-only CT clamp can be inaccurate**

A DIY CT clamp that measures only current has to assume the voltage and power factor to calculate the power. Power factor describes how much of the current actually does useful work. Inverters, battery systems, and other electronics can draw current that does little or no useful work, even when they are producing or using almost no power. A current-only clamp cannot tell the difference. It multiplies the current it measures by an assumed voltage, so it can report power that is not really flowing.

For example, a solar inverter left idle overnight can still draw a small standby current. In reality this is a small amount of energy being consumed, not produced, but a current-only clamp cannot tell the direction of flow. It may report this current as production, even though the panels are generating nothing. Depending on the inverter, this false reading is often tens to hundreds of watts, which can add up to a noticeable amount of energy over time.

### 由能源供应商提供的数据

一些能源供应商提供集成，可以向 Home Assistant 提供实时或历史能源使用数据。

历史使用数据可能会有几天的延迟，具体取决于你的供应商。如果能源仪表盘今天没有数据，请选择你的供应商已发布数据的较早日期。

### 手动集成

如果你手动集成传感器，例如使用 [MQTT](/home-assistant/integrations/mqtt.md) 或 [Template](/home-assistant/integrations/template.md) 集成：请确保为这些传感器设置并提供 `device_class`、`state_class` 和 `unit_of_measurement`。

### Creating an energy sensor from a power sensor

A grid connection needs energy sensors, measured in kWh.
If your meter or CT clamp only reports power, measured in W or kW, you can calculate energy from it with the [Integration (Riemann sum integral)](/home-assistant/integrations/integration/index.md#energy) integration.

1. Go to [![Open Settings > Devices & services > Helpers in your Home Assistant instance.](https://my.home-assistant.io/badges/helpers.svg)](https://my.home-assistant.io/redirect/helpers/) and select **Create helper**.
2. Select **Integral sensor**.
3. For **Input sensor**, select your power sensor.
4. Set **Metric prefix** to **k** and **Time unit** to **Hours**, so the result is in kWh.
5. Select **Submit**, then add the new sensor to your grid connection.

The new sensor starts counting when you create it, so earlier values are not included.

Each energy sensor needs a power sensor that only reports positive values.
If your power sensor is positive when importing and negative when exporting, first split it into two positive power sensors, for example with [template sensors](/home-assistant/integrations/template/index.md).
Then create one energy sensor for energy consumed from the grid and one for energy returned to the grid.
For details on the sign, see [power measurement sign conventions](/home-assistant/docs/energy/faq/index.md#power-measurement-sign-conventions).

## Add the data to the Energy dashboard

一旦你的能源数据在 Home Assistant 中可用，就可以将其添加到能源仪表盘：

1. Go to **Settings** > **Dashboards** > **Energy**.
2. Under **Electricity grid**, select **Add grid connection**.
3. Select the statistic that represents the energy consumed from the grid.
4. If applicable, also select the statistic for energy returned to the grid.
5. Optional: to show real-time power on the dashboard, set **Type of power measurement** and select your power sensor or sensors. If you select **Two sensors**, select one sensor for **Power imported from grid** and one for **Power exported to grid**. For details, see [power measurement sign conventions](/home-assistant/docs/energy/faq/index.md#power-measurement-sign-conventions).
6. Save the grid connection.

只有兼容的统计项可供选择。这些统计项可以来自传感器实体，也可以由集成直接提供。由集成直接提供的统计项不会作为传感器实体显示在其集成页面上，但你可以在能源仪表盘配置中选择它们。

对于提供历史使用统计数据的集成，请选择该集成文档中描述的消耗统计项。集成页面上显示的账单汇总和使用预测有不同的用途。

功率传感器为仪表盘添加实时和历史功率视图。能源总量在没有它的情况下也能正常工作。

如果你的能源供应商使用多个费率，请为每个费率添加一个电网连接，每个连接都有各自的能源消耗统计项，以及（如适用）能源回馈统计项。由于功率传感器测量的是你的整个电表，你只需将其添加到其中一个连接即可。同一个功率传感器不能用于多个电网连接。

### 故障排除

如果你无法在电网消耗下拉菜单中选择你的能源或功率传感器，请确保其数值已在记录器（Recorder）设置中被记录。

[能源集成](/home-assistant/integrations/index.md#energy)

_免责声明：本页面上的某些链接是帮助支持 Home Assistant 项目的联盟营销链接。_
