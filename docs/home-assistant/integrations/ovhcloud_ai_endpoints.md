---
title: OVHcloud AI Endpoints
ha_release: 2026.6
ha_domain: ovhcloud_ai_endpoints
related:
  - docs: /voice_control/voice_remote_expose_devices/
  - title: 向语音助手公开实体
  - docs: /voice_control/assist_create_open_ai_personality/
  - title: 创建 AI 个性
ha_integration_type: service
ha_category:
  - AI models
ha_iot_class: Cloud Polling
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@Crocmagnon'
ha_platforms:
  - conversation
  - diagnostics
description: 有关如何在 Home Assistant 中将 OVHcloud AI Endpoints 集成为对话代理的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# OVHcloud AI Endpoints

**OVHcloud AI Endpoints** 集成 为 Home Assistant 添加了一个由 [OVHcloud AI Endpoints](https://endpoints.ai.cloud.ovh.net/) 提供支持的对话代理。OVHcloud AI Endpoints 是一个无服务器推理平台，为您提供托管在欧洲的精选开放权重大型语言模型目录。

控制 Home Assistant 是通过为 AI 提供**设备控制**工具集来实现的。您可以在 [![Open 公开实体页面 in your Home Assistant instance.](https://my.home-assistant.io/badges/voice_assistants.svg)](https://my.home-assistant.io/redirect/voice_assistants/) 中控制它可以访问哪些设备和实体。AI 可以为您提供有关设备的信息并控制它们。

当您通过 assistant 与 OVHcloud AI Endpoints 对话代理交谈时，Home Assistant 会首先检查您的[句子触发器](/home-assistant/triggers/conversation/)。如果其中之一匹配，则由句子触发器进行回答，对话代理不会收到该句子。当您直接调用对话代理时（例如使用 `conversation.process` 动作），句子触发器不会运行。当您回答对话代理的后续问题时，句子触发器也不会运行。

如果您希望将对话数据保留在欧洲云服务提供商内，或者想使用 OVHcloud AI Endpoints 目录中的特定开放权重模型，此集成会非常有用。

## 前提条件

- 您需要一个可以访问 AI Endpoints 产品的 [OVHcloud 账户](https://www.ovhcloud.com/)。
- 这是一项付费服务。请在 [OVHcloud 控制面板](https://manager.eu.ovhcloud.com/)中监控您的使用量和费用，以避免产生意外费用。

### 生成 API 密钥

API 密钥用于对发送到 OVHcloud AI Endpoints 的请求进行身份验证。要生成 API 密钥，请遵循[官方指南](https://docs.ovhcloud.com/en/guides/public-cloud/ai-machine-learning/ai-endpoints-getting-started)。

该指南包含以下步骤：

1. 登录 [OVHcloud 控制面板](https://manager.eu.ovhcloud.com/#/hub/)。
2. 进入 **Public Cloud** 部分，选择您的项目或创建一个新项目。
3. 在左侧菜单的 **AI & Machine Learning** 下，选择 **AI Endpoints**。
4. 打开 **API keys** 标签页并创建一个新的 API 密钥。
5. 复制生成的密钥。您将使用它来配置集成。

## 配置

要将 OVHcloud AI Endpoints service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ovhcloud_ai_endpoints)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ovhcloud_ai_endpoints) 按钮。

- 搜索 **OVHcloud AI Endpoints** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`API key`**：来自 OVHcloud AI Endpoints 的 API 密钥，用于对请求进行身份验证。

## 选项

要为 OVHcloud AI Endpoints 定义选项，请按照以下步骤操作：

1. 在 Home Assistant 中，前往 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。
2. 如果配置了多个 OVHcloud AI Endpoints 实例，请选择要配置的实例。
3. 在卡片上，选择齿轮图标 [mdi:cog-outline]。
   - 如果卡片上没有齿轮图标，则该集成不支持此服务的选项。

   ![屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标](/home-assistant/images/screenshots/service-options.png)

4. 编辑选项，然后选择 **提交** 以保存更改。

该集成支持添加一个或多个对话代理作为子条目。每个对话代理都绑定到 OVHcloud AI Endpoints 目录中的一个模型。要添加对话代理，请前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)，打开 **OVHcloud AI Endpoints** 集成，然后选择 **Add conversation agent**。

对话代理具有以下配置选项：

- **`Model`**：对话代理使用的模型。可用模型列表直接从 OVHcloud AI Endpoints 目录获取。有关每个模型的详细信息，请参阅 [OVHcloud AI Endpoints 文档](https://endpoints.ai.cloud.ovh.net/)。
- **`Instructions`**：给 AI 的关于如何响应您请求的指令。使用 [Home Assistant Templating](/home-assistant/docs/templating/) 编写。
- **`AI tools`**：**Device control** 仅访问您[公开](/home-assistant/voice_control/voice_remote_expose_devices/)给语音助手的实体。**Home Assistant** 可以访问所有内容，但仅适用于管理员，不适用于语音卫星设备。详情请参阅 [AI 工具集](/home-assistant/integrations/llm/#sets-of-ai-tools)。

## 支持的功能

该集成为每个已配置的对话代理提供一个[对话](/home-assistant/integrations/conversation/)实体。您可以使用此实体：

- 通过 Home Assistant 界面与模型聊天。
- 在 [Assist pipeline](/home-assistant/integrations/assist_pipeline/) 中将模型用作对话代理。
- 通过 `conversation.process` 动作在自动化和脚本中触发模型。

### Assist pipeline

您可以按照[语音指南](/home-assistant/voice_control/assist_create_open_ai_personality/)中的说明，在 [Assist pipeline](/home-assistant/integrations/assist_pipeline/) 中设置您的 OVHcloud AI Endpoints 对话代理。然后，您可以通过 Home Assistant 网页界面聊天，也可以在 [Android](/home-assistant/voice_control/android/) 或 [Apple](/home-assistant/voice_control/apple/) 设备上使用 [Home Assistant Companion App](https://companion.home-assistant.io/docs/getting_started/) 聊天，或者通过 [Assist 卫星设备](/home-assistant/integrations/assist_satellite/)进行语音对话。

[公开实体](/home-assistant/voice_control/voice_remote_expose_devices/)并为希望模型控制的实体配置别名。

## 已知限制

- 只能使用支持 OVHcloud AI Endpoints 的 OpenAI 兼容聊天补全 API 的模型。
- **AI tools** 设置需要支持工具调用（tool calling）才能工作。如果所选模型不支持工具调用，代理仍会回答问题，但无法控制您的设备。

## 移除集成

此集成遵循标准的集成移除流程。无需执行额外步骤。

### 从 Home Assistant 中移除集成实例

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择集成卡片。
2. 在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择**删除**。
   - 根据集成的不同，条目会列在以下标题之一下方：
     - **设备**
     - **集线器**
     - **服务**
     - **集成条目**
3. 要确认，请选择**删除**。
   - Home Assistant 还会删除该条目的设备和实体。
4. 如果 Home Assistant 要求你重启，请[重启 Home Assistant](/home-assistant/common-tasks/general/restarting/#restarting-home-assistant)。
5. 如果 Home Assistant 询问是否也删除应用凭据，请选择**移除**或**保留**。
   - 如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。
   - 要稍后删除它们，请参阅[删除应用凭据](/home-assistant/integrations/application_credentials/#deleting-application-credentials)。
