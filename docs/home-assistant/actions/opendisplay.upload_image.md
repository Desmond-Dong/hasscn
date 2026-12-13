---
title: 上传图片
action: opendisplay.upload_image
domain: opendisplay
description: 将图片上传到 OpenDisplay 设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 上传图片

使用此动作将图片上传到 OpenDisplay 设备。Home Assistant 会调整图片大小并进行抖动处理，以匹配显示器的分辨率和色彩调色板。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本上传图片：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **OpenDisplay: Upload image**。
6. 在 **设备** 字段中选择 OpenDisplay 设备，然后在 **图片** 字段中选择要上传的图片。
7. 要控制图片的处理方式，请打开 **附加选项** 并设置可用选项：**旋转**、**抖动模式**、**刷新模式**、**适配模式** 和 **色调压缩**。
8. 选择 **保存**。

此动作不支持目标。请在 **设备** 字段中选择 OpenDisplay 设备，而不是选择区域、设备、实体或标签。

### UI 中的选项

- **`Device`**（必需）：要上传图片到的 OpenDisplay 设备。
- **`Image`**（必需）：要上传到显示器的图片。
- **`Rotation`**（可选）：顺时针旋转的角度。可选择 0、90、180 或 270。默认值为 0。
- **`Dither mode`**（可选）：将图片转换为显示器色彩调色板所使用的抖动算法。可用选项为 None、Burkes、Ordered、Floyd-Steinberg、Atkinson、Stucki、Sierra、Sierra Lite 和 Jarvis-Judice-Ninke。默认值为 Burkes。
- **`Refresh mode`**（可选）：显示器刷新模式。全刷新可消除残影但速度较慢。快速刷新并非所有显示器都支持。默认值为 Full。
- **`Fit mode`**（可选）：图片如何适配显示器尺寸。可用选项为 Stretch、Contain、Cover 和 Crop。默认值为 Contain。
- **`Tone compression`**（可选）：动态范围压缩强度，范围为 0 到 100%。将此选项留空以进行自动压缩。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `opendisplay.upload_image`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: opendisplay.upload_image
  data:
    device_id: "a1b2c3d4e5f6"
    image:
      media_content_id: "media-source://media_source/local/artwork.png"
      media_content_type: "image/png"
```

</details>

这会将您媒体文件夹中的一张图片上传到 OpenDisplay 设备。

### YAML 中的选项

- **`device_id`**（`string`，必需）：要上传图片到的 OpenDisplay 设备的 ID。
- **`image`**（`map`，必需）：要上传到显示器的图片，从媒体源中选择。
- **`rotation`**（`integer`，可选，默认 `0`）：顺时针旋转的角度。为 `0`、`90`、`180` 或 `270` 之一。
- **`dither_mode`**（`string`，可选，默认 `burkes`）：将图片转换为显示器色彩调色板所使用的抖动算法。为 `none`、`burkes`、`ordered`、`floyd_steinberg`、`atkinson`、`stucki`、`sierra`、`sierra_lite` 或 `jarvis_judice_ninke` 之一。
- **`refresh_mode`**（`string`，可选，默认 `full`）：显示器刷新模式。`full` 可消除残影但速度较慢。`fast` 并非所有显示器都支持。
- **`fit_mode`**（`string`，可选，默认 `contain`）：图片如何适配显示器尺寸。`contain` 缩放以适配并填充剩余空间，`cover` 缩放以填满并裁剪溢出部分，`stretch` 将图片拉伸至显示器尺寸，`crop` 以原始分辨率居中裁剪而不缩放。
- **`tone_compression`**（`float`，可选）：动态范围压缩强度，范围为 0 到 100%。省略此选项以进行自动压缩。

## 了解更多

- 如果图片包含 EXIF 方向信息，Home Assistant 会在调整大小和抖动处理之前使用它将图片旋转到预期的方向。这有助于以纵向拍摄的照片在显示器上正确显示。
- 开始新的上传会取消同一集成条目中已在进行的上传。
- 如果身份验证失败，Home Assistant 会启动重新身份验证流程，以便您输入当前的加密密钥。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：每天早上显示每日图片

每天早上在显示器上显示您媒体文件夹中的一张图片。

- **触发器**：时间：07:00:00
- **动作**：OpenDisplay: Upload image
  - **设备**：您的 OpenDisplay 设备
  - **图片**：要显示的图片

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Show the daily image on the display"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: opendisplay.upload_image
      data:
        device_id: "a1b2c3d4e5f6"
        image:
          media_content_id: "media-source://media_source/local/daily.png"
          media_content_type: "image/png"
```

</details>

</details>

### 自动化：日落时显示图片

在日落时更改显示器上的图片。

- **触发器**：日落
- **动作**：OpenDisplay: Upload image
  - **设备**：您的 OpenDisplay 设备
  - **图片**：要显示的图片

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Show a sunset image on the display"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: opendisplay.upload_image
      data:
        device_id: "a1b2c3d4e5f6"
        image:
          media_content_id: "media-source://media_source/local/sunset.png"
          media_content_type: "image/png"
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
