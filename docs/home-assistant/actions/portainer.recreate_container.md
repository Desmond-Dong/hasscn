---
title: 重新创建容器
action: portainer.recreate_container
domain: portainer
description: 在 Portainer 端点上重新创建一个容器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - portainer.prune_images
search: false
---

# 重新创建容器

**Portainer: 重新创建容器**动作会在 Portainer 端点上重新创建一个容器。这比重启更具破坏性，因为容器会被停止、移除，然后使用相同的配置重新创建。您可以选择先拉取镜像，以将容器更新到最新版本。

:::caution
重新创建容器会停止它、移除它，然后重新创建它。任何未存储在卷（volume）或绑定挂载（bind mount）中的数据都将丢失。请谨慎使用此动作。
:::

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中重新创建容器：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建**以新建一个。
3. 如果您正在设置新的自动化，请在**当…时**部分添加触发器。脚本不需要触发器。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Portainer: 重新创建容器**。
6. 选择要重新创建的**容器**。
7. 可选：设置超时时间，以及是否先拉取镜像。
8. 选择**保存**。

此动作不支持目标。在用户界面中，您通过**容器**字段选择容器，而不是选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Container`**（必需）：要重新创建的容器。
- **`Timeout`**（可选）：在强制终止容器之前等待其停止的时间。如果未提供，将使用默认值 5 分钟。
- **`Pull image`**（可选）：在重新创建容器之前拉取镜像。这可用于将容器更新到镜像的最新版本。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `portainer.recreate_container`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: portainer.recreate_container
  data:
    container_device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
    pull_image: true
```

</details>

### YAML 中的选项

- **`container_device_id`**（`string`，必需）：要重新创建的容器设备的 ID。
- **`timeout`**（`map`，可选）：在强制终止容器之前等待其停止的时间，例如 `minutes: 5`。如果未提供，将使用默认值 5 分钟。
- **`pull_image`**（`boolean`，可选，默认 `false`）：是否在重新创建容器之前拉取镜像。这可用于将容器更新到镜像的最新版本。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：将容器更新到最新镜像

此自动化会重新创建一个容器并先拉取最新镜像，使正在运行的容器获取新版本。

- **触发器**：时间
  - **在时间**：`04:30`
- **动作**：Portainer: 重新创建容器

<details>
<summary>将容器更新到最新镜像的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Update Portainer container to latest image"
  triggers:
    - trigger: time
      at: "04:30:00"
  actions:
    - action: portainer.recreate_container
      data:
        container_device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
        pull_image: true
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [清理未使用的镜像](/home-assistant/actions/portainer.prune_images/)：从 Portainer 端点中移除未使用的镜像。
