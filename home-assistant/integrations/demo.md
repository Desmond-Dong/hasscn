> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Demo

**Demo** 集成 允许您使用那些提供实现演示的集成。演示实体是虚拟的，但会向您展示实际平台的外观。这样，您可以运行自己的演示实例，就像在线的 [Home Assistant 演示](https://www.home-assistant.io/demo/) 一样，同时还可以结合您自己真实的/可用的平台。

可用的演示平台：

- [空气质量](/home-assistant/integrations/air_quality/index.md) (`air_quality`)
- [警报控制面板](/home-assistant/integrations/alarm_control_panel/index.md) (`alarm_control_panel`)
- [二进制传感器](/home-assistant/integrations/binary_sensor/index.md) (`binary_sensor`)
- [按钮](/home-assistant/integrations/button/index.md) (`button`)
- [日历](/home-assistant/integrations/calendar/index.md) (`calendar`)
- [摄像头](/home-assistant/integrations/camera/index.md) (`camera`)
- [温控](/home-assistant/integrations/climate/index.md) (`climate`)
- [卷帘](/home-assistant/integrations/cover/index.md) (`cover`)
- [设备追踪器](/home-assistant/integrations/device_tracker/index.md) (`device_tracker`)
- [风扇](/home-assistant/integrations/fan/index.md) (`fan`)
- [地理位置](/home-assistant/integrations/geo_location/index.md) (`geo_location`)
- [加湿器](/home-assistant/integrations/humidifier/index.md) (`humidifier`)
- [图像处理](/home-assistant/integrations/image_processing/index.md) (`image_processing`)
- [割草机](/home-assistant/integrations/lawn_mower/index.md) (`lawn_mower`)
- [灯](/home-assistant/integrations/light/index.md) (`light`)
- [锁](/home-assistant/integrations/lock/index.md) (`lock`)
- [媒体播放器](/home-assistant/integrations/media_player/index.md) (`media_player`)
- [通知](/home-assistant/integrations/notify/index.md) (`notify`)
- [数字](/home-assistant/integrations/number/index.md) (`number`)
- [遥控器](/home-assistant/integrations/remote/index.md) (`remote`)
- [选择](/home-assistant/integrations/select/index.md) (`select`)
- [传感器](/home-assistant/integrations/sensor/index.md) (`sensor`)
- [警报器](/home-assistant/integrations/siren/index.md) (`siren`)
- [开关](/home-assistant/integrations/switch/index.md) (`switch`)
- [文本](/home-assistant/integrations/text/index.md) (`text`)
- [文本转语音](/home-assistant/integrations/tts/index.md) (`tts`)
- [更新](/home-assistant/integrations/update/index.md) (`update`)
- [吸尘器](/home-assistant/integrations/vacuum/index.md) (`vacuum`)
- [阀门](/home-assistant/integrations/valve/index.md) (`valve`)
- [热水器](/home-assistant/integrations/water_heater/index.md) (`water_heater`)
- [天气](/home-assistant/integrations/weather/index.md) (`weather`)

要在 Home Assistant 中集成演示平台，请在您的 `configuration.yaml` 文件中添加以下部分。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。

```yaml
# Example configuration.yaml entry
demo:
```

```yaml
"[component]":
  description: 集成的名称，如配置示例上方的列表中所示。
  required: true
  type: string
```
