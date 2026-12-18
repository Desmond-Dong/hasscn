> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# TOLO Sauna

**TOLO Sauna** 集成 集成允许您通过 Home Assistant 控制 [Steamtec TOLO](https://www.tolosauna.com/) 设备。

## 前提条件

要通过 Home Assistant 连接到您的 TOLO 系统，您需要拥有 TOLO App Control Box，这也是使用手机控制 TOLO 系统所必需的。
请将 TOLO App Control Box 连接到您的网络。
若要自动检测，您的 Home Assistant 实例需要与 TOLO App Control Box 处于同一网络广播域中（对于普通家庭网络通常都是如此）。
不过，您也可以手动定义 Home Assistant TOLO 集成应连接的 IP 地址。
请使用您的路由器查找 TOLO App Control Box 的 IP 地址。

## 功能

**总体说明：**
TOLO 系统可以配备许多可选配件，例如[灯](#light-control)、[风扇](#fan-control)、[香薰油注入器](#aroma-therapy)、[盐雾雾化器](#salt-bath)和[除垢泵](#sweeping-and-descaling)。
TOLO 系统不会反馈连接了哪些可选配件。因此，TOLO 集成始终会提供所有可能的实体（entity），即使由于缺少可选配件而导致某些功能不可用。

### 桑拿运行模式

TOLO 集成提供了一个气候（climate）实体，用于控制 TOLO 系统的总体运行模式。
该模式可以是 _Off_（关闭）、_Heat_（加热）或 _Dry_（干燥）。

- _Off_：能源被切断，水锅炉为空（或即将排空，参见[清扫与除垢](#sweeping-and-descaling)）。
- _Heat_：这是享受桑拿或蒸汽浴的正常运行模式。
  如果 _Power timer_ 设置为大于零的值，TOLO 系统将在 _Power timer_ 设置中配置的分钟数后自动关闭。
  如果 _Power timer_ 设置为零，TOLO 系统将无限期运行，直到手动关闭。
- _Dry_：在此模式下，除风扇外所有设备均关闭。
  此模式可在关闭 TOLO 系统时使用，以降低房间湿度。
  在 _Fan timer_（参见[风扇控制](#fan-control)）中配置的时间过后，风扇和 TOLO 系统将自动转为 _Off_。

### 温度与湿度

TOLO 系统允许设置 35°C 至 60°C 之间的目标温度。
TOLO 系统将持续加热并产生蒸汽，直到室温传感器达到配置的目标温度。

目标湿度可设置在 60% 至 99% 之间。
一旦达到配置的湿度，蒸汽发生器将停止产生蒸汽。
如果之后湿度低于 6%（该值由 TOLO 系统硬编码，无法通过 TOLO 集成更改），TOLO 系统将再次开始产生蒸汽。
仅当 TOLO 系统配备湿度传感器（不属于默认配置）时，此设置才会生效。
如果没有湿度传感器，蒸汽的产生将仅取决于温度。

### 灯光控制

TOLO 系统允许您连接 RGB LED，并可通过 TOLO 集成进行控制。
TOLO 系统提供两种 LED 工作模式：_manual_（手动）和 _automatic_（自动）。

- _Manual_：开启后，RGB LED 将保持同一颜色，直到通过按下 _Next color_ 按钮手动更改。
- _Automatic_：开启后，RGB LED 将缓慢地从一种颜色渐变到另一种颜色。

### 风扇控制

TOLO 系统允许您连接一个风扇，用于在蒸汽产生关闭后降低湿度。
一旦激活，风扇将在 1 到 60 分钟之间自动关闭，具体取决于 _Fan timer_ 设置。

### 香薰疗法

TOLO 系统允许您连接一个香薰油注入器，其插槽可容纳一种或两种香薰香料。
启用后，香薰泵将每 5 分钟工作一次，每次 5 秒。
遗憾的是，TOLO 系统不允许更改这些间隔。
如需更短的泵激活间隔，TOLO 手册建议手动禁用并重新启用 _Aroma therapy_。

### 盐浴

TOLO 系统允许您连接一个盐雾雾化器，用于向桑拿房或蒸汽浴室中喷入盐雾，以进行盐浴。
使用 _Salt bath timer_，可以将盐浴功能配置为无限期运行（将 _Salt bath timer_ 设置为 0）或在 1 到 60 分钟之间的预定义时间内运行。

### 清扫与除垢

TOLO 系统内置了清扫和除垢功能。
TOLO 集成目前不支持此功能，将在即将发布的版本中添加。

### 诊断信息

除上述控制功能外，TOLO 集成还提供以下诊断信息：

- _Power timer_：
  TOLO 系统开启后将继续产生蒸汽的剩余时间。
- _Fan timer_：
  风扇开启后将继续运行的剩余时间。
- _Salt bath timer_：
  盐浴开启后将继续保持激活的剩余时间。
- _Tank temperature_：
  水箱中水的当前温度。
  在 _Heat_ 模式下应接近 100°C。
- _Water level_：
  水箱中的当前水位。
  关闭时应为 0%，在 _Heat_ 模式下应为 100%。
- _Water in/out valves_：
  指示 TOLO 系统当前是否正在进水或排水。
  启动时，_Water in valve_ 应为打开状态，而 _Water out valve_ 应为关闭状态。
  在 _Heat_ 运行期间，两个阀门通常都应处于关闭状态，只有在需要补充已消耗的水时才会短暂打开。
  关闭时，_Water out valve_ 应保持打开状态。

## 配置

要将 TOLO Sauna device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=tolo)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。

- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open Add integration in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=tolo) 按钮。

- 搜索 **TOLO Sauna** 并选择它。

- 按照屏幕上的说明完成设置。

</details>
