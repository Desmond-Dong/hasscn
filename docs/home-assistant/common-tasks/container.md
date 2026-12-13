---
title: 常见任务 - Home Assistant Container
description: Home Assistant Container 安装特有的任务，包括更新容器镜像和管理底层 Docker 环境。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
installation: container
search: false
---

# 常见任务 - Home Assistant Container

## 备份

要了解如何备份系统或如何从备份恢复系统，请参阅[常见任务](/home-assistant/common-tasks/general/backups/)下的备份文档。

## 更新

要更新集成和设备、一次安装多个更新或跳过某个更新，请参阅[更新 Home Assistant、应用和设备](/home-assistant/common-tasks/general/updating/)。

#### 前提条件

1. [备份您的安装](/home-assistant/common-tasks/general/backups/)，并将备份和[备份应急工具包](/home-assistant/more-info/backup-emergency-kit/)存放在安全的地方。
   - 这可确保您在需要时能够[从备份恢复您的安装](/home-assistant/common-tasks/general/backups/#restoring-a-backup)。
2. 在 [Home Assistant 发布说明](https://www.home-assistant.io/blog/categories/core/)中查看不向后兼容的更改。请务必查看您当前运行的版本与要升级到的版本之间的所有发布说明。使用浏览器中的搜索功能（`CTRL + f` / `CMD + f`）并搜索 **Backward-incompatible changes**。

#### 更新 Home Assistant Core

要更新 Home Assistant Core，请选择以下选项之一。



更新后，请检查 [![Open **Settings** > **System** > **Repairs** in your Home Assistant instance.](https://my.home-assistant.io/badges/repairs.svg)](https://my.home-assistant.io/redirect/repairs/) 和 [![Open **Settings** > **System** > **Logs** in your Home Assistant instance.](https://my.home-assistant.io/badges/logs.svg)](https://my.home-assistant.io/redirect/logs/)，查看您的配置中是否存在需要处理的问题。

### 运行测试版

如果您想在其他人之前测试下一个版本，可以安装测试版。

```bash
docker pull {{ site.installation.container }}:beta
```

**[然后您需要使用新镜像重新创建容器。](/home-assistant/installation/linux#install-home-assistant-container)**

### 运行开发版本

如果你想始终使用最前沿的 Home Assistant Core 开发分支，可以升级到 `dev`。

:::caution
`dev` 分支很可能不稳定。潜在后果包括数据丢失和实例损坏。
:::

```bash
docker pull {{ site.installation.container }}:dev
```

**[然后你需要使用新镜像重新创建容器。](/home-assistant/installation/linux#install-home-assistant-container)**

### 运行特定版本

要查看系统正在运行的版本，请前往 [![Open **Settings** > **About** in your Home Assistant instance.](https://my.home-assistant.io/badges/info.svg)](https://my.home-assistant.io/redirect/info/)。

您不必运行最新版本的 Home Assistant Core。您也可以运行特定版本。例如，某次更新可能会导致您使用的某个集成出现问题。此时，您可以继续使用之前的版本，直到修复版本发布。要回退到较早的版本，请参阅[降级到较早的版本](#downgrading-to-an-earlier-version)。

下面的示例使用版本 `2026.12.0`。请将其替换为您想要运行的版本。

```bash
docker pull {{ site.installation.container }}:2026.12.0
```

**[然后，您需要使用新镜像重新创建容器。](/home-assistant/installation/linux#install-home-assistant-container)**

#### 降级到较早的版本

要回退到较早的版本，请恢复备份。请使用您在运行该版本时创建的备份。有关步骤，请参阅[恢复备份](/home-assistant/common-tasks/general/backups/#restoring-a-backup)。

您也可以在不使用备份的情况下安装较早的版本。但这不会撤销较新版本对您的数据所做的更改。例如，某次更新可能会将您的数据库转换为新的格式，也可能会转换某些集成的设置。较早的版本无法读取新格式。这样，您的历史记录将停止记录，某些集成也无法加载。

对于默认数据库，请使用同时包含 Home Assistant 设置和数据库的备份。如果您使用托管在外部服务器上的数据库，还应恢复在运行较早版本时创建的单独数据库备份。恢复这些备份会将其中包含的数据恢复到您创建备份时的时间点。之后对该数据的任何更改都将丢失。

恢复备份不会更改您容器的版本。首先，使用较早版本的镜像重新创建容器。然后，恢复备份。在恢复备份之前，Home Assistant 可能会显示错误，因为您的数据仍处于较新的格式。

## 忘记密码与密码重置

如果您忘记了密码，请参阅[我把自己锁在外面了！](/home-assistant/docs/locked_out/)。

## 配置检查

在更改配置文件后，请在重启 Home Assistant Core 之前检查配置是否有效。

_如果你的容器名称不是 `homeassistant`，请修改下面示例中的相应部分。_

运行完整检查：

```bash
docker exec homeassistant python -m homeassistant --script check_config --config /config
```

列出所有已加载的文件：

```bash
docker exec homeassistant python -m homeassistant --script check_config --files
```

查看某个集成的配置（此示例中为 [`light`](/home-assistant/integrations/light)）：

```bash
docker exec homeassistant python -m homeassistant --script check_config --info light
```

或查看所有集成的配置

```bash
docker exec homeassistant python -m homeassistant --script check_config --info all
```

你可以通过命令行获取帮助：

```bash
docker exec homeassistant python -m homeassistant --script check_config --help
```
