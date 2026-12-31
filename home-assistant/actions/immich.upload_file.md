> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 上传文件

**Immich：上传文件** 动作会将媒体文件（例如照片或视频）发送到你的 Immich 实例。你还可以选择将上传的文件直接放入你的某个相册中。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本上传文件：

1. 转到 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建** 来新建一个。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Immich：上传文件**。
6. 选择要上传到的 **Immich 实例**。
7. 选择要上传的 **文件**。
8. 可选：输入 **相册 ID**，将文件放入特定相册。
9. 选择 **保存**。

### 界面中的选项

- **`Immich 实例`**（必需）：要将文件上传到的 Immich 实例。
- **`文件`**（必需）：要上传的媒体文件。
- **`相册 ID`**（可选）：上传后将文件放入的相册。要查找相册 ID，请在 Immich Web 界面中打开该相册。 ID 是 URL 的最后一部分，`https://your-immich-instance/albums/<ALBUM-ID>`。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md) 和 [脚本](/home-assistant/docs/script/index.md)。

在 YAML 中，将此动作称为 `immich.upload_file`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: immich.upload_file
  data:
    config_entry_id: YOUR_CONFIG_ENTRY_ID
    file:
      media_content_id: "media-source://media_source/local/photo.jpg"
      media_content_type: "image/jpeg"
    album_id: YOUR_ALBUM_ID
```

</details>

这会将本地照片上传到所选的 Immich 实例，并将其放入指定的相册。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要将文件上传到的 Immich 实例。
- **`file`**（`string`，必需）：要上传文件的 MIME 类型，例如 `image/jpeg`。
- **`album_id`**（`string`，可选）：上传后将文件放入的相册。要查找相册 ID，请在 Immich Web 界面中打开该相册。 ID 是 URL 的最后一部分，`https://your-immich-instance/albums/<ALBUM-ID>`。

## 亲自试一试

准备好测试了吗？打开 [![Open Settings > Tools > Actions in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 脚本：上传摄像头快照

使用 [`camera.snapshot`](/home-assistant/actions/camera.snapshot.md) 动作拍摄摄像头实体的快照，使用 [本地媒体](/home-assistant/integrations/media_source/index.md#local-media) 路径存储它，然后将其上传到你的 Immich 实例中的特定相册。

<details>
<summary>上传摄像头快照的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
script: |
  sequence:
    - variables:
        file_name: camera.yourcamera_{{ now().strftime("%Y%m%d-%H%M%S") }}.jpg
    - action: camera.snapshot
      data:
        filename: "/media/{{ file_name }}"
      target:
        entity_id: camera.yourcamera
    - action: immich.upload_file
      data:
        config_entry_id: 01JVJ0RA387MWA938VE8HGXBMJ
        file:
          media_content_id: "media-source://media_source/local/{{ file_name }}"
          media_content_type: "image/jpeg"
        album_id: f2de0ede-d7d4-4db3-afe3-7288f4e65bb1
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
