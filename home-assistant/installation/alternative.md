> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 其他系统

本页介绍运行 Home Assistant 的其他方式：

- [在虚拟机中运行 Home Assistant Operating System](#install-home-assistant-operating-system)：在你已使用的虚拟机管理程序（hypervisor）上的虚拟机中运行 Home Assistant Operating System。例如 Proxmox 或 VMware ESXi。
- [在 NAS 上运行 Home Assistant Container](#install-home-assistant-container)：使用 Home Assistant Container，Home Assistant 在你的 Synology 或 QNAP NAS 上的容器中运行。Container 安装类型不支持 应用。

如果你不熟悉虚拟机，请改用 [Home Assistant Green](https://www.home-assistant.io/green/)。它已预装 Home Assistant。
你也可以将 Home Assistant Operating System 直接安装到 [Raspberry Pi](/home-assistant/installation/raspberrypi.md) 或 [ODROID](/home-assistant/installation/odroid.md) 上。

## 安装 Home Assistant Operating System

前提条件：

- 一个虚拟机管理程序。例如 Proxmox 或 VMware ESXi。
  - 如果你在自己的电脑上使用 VirtualBox 或 KVM，请按照 [Windows](/home-assistant/installation/windows/index.md)、[macOS](/home-assistant/installation/macos/index.md) 或 [Linux](/home-assistant/installation/linux/index.md) 的步骤操作。

### 下载合适的镜像

- [Proxmox 及其他基于 KVM 的虚拟机管理程序][qcow2] (.qcow2)
- [VMware ESXi/vSphere][Virtual Appliance] (.ova)

下载镜像后，如有必要请先解压。例如，如果它是 ZIP 文件，请先解压。

### 创建并配置虚拟机

创建虚拟机时，请根据预期的工作负载分配内存和 CPU 资源。如果工作负载增加，你可以稍后再提高这些资源。

虚拟机至少需要以下资源：

- 内存：2 GB RAM
- 处理器：2 个 vCPU

要创建虚拟机，请按照你所使用的虚拟机管理程序的说明操作：

### 启动你的虚拟机

1. 启动虚拟机。
   - 结果：Home Assistant Operating System 启动。这可能需要几分钟。
2. 在你电脑的浏览器中，访问 <a href="http://homeassistant.local" target="_blank">homeassistant.local</a>。

:::note
如果你的网络配置较为严格，你可能需要通过 <a href="http://homeassistant" target="_blank">homeassistant</a> 或 `http://X.X.X.X`（将 X.X.X.X 替换为你虚拟机的 IP 地址）来访问 Home Assistant。
:::

Home Assistant Operating System 已安装并可访问后，你可以继续进行入门引导（onboarding）。

<a href="/home-assistant/getting-started/onboarding/" class="link-card next-step">
    <div class="material-card text">
        <p><iconify-icon inline icon=""></iconify-icon>&nbsp;&nbsp;Onboarding</p>
        <svg viewBox="0 0 24 24"><path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" /></svg>

```
</div>
```

</a>

[qcow2]: https://github.com/home-assistant/operating-system/releases/download//haos_ova-.qcow2.xz

[Virtual Appliance]: https://github.com/home-assistant/operating-system/releases/download//haos_ova-.ova

## 安装 Home Assistant Container

### Synology NAS

搭载 DSM 的 Synology 现在通过 Container Manager 套件支持容器管理，让您无需命令行即可安装 Home Assistant。有关该套件的详细信息（包括兼容性信息，即您的 NAS 是否受支持），请参见 [https://www.synology.com/en-us/dsm/packages/ContainerManager](https://www.synology.com/en-us/dsm/packages/ContainerManager)。
步骤如下：

- 使用 Synology 的套件中心安装 **Container Manager** 套件。
- 启动 Container Manager 应用并前往**注册表**部分。
- 在注册表页面中，搜索 `homeassistant/home-assistant` 并选择**下载**。选择 **stable** 标签。
- 等待映像拉取完成。
- 前往 Container Manager 应用的**映像**部分。
- 选择 `homeassistant/home-assistant` 映像并选择**运行**。
- 在**常规设置**页面上：
  - 选择您想要的容器名称（例如 `homeassistant`）。
  - 如果愿意，可设置**启用自动重新启动**。
  - 选择**下一步**。
- 在**高级设置**页面上：
  - 在**卷设置**部分，选择**添加文件夹**，然后选择现有文件夹或添加新文件夹（例如，在 `docker` 共享文件夹中，添加一个名为 `homeassistant` 的新文件夹，然后在该新文件夹中再添加另一个新文件夹 `config`），接着选择**选择**。然后将**装载路径**编辑为 `/config`，并将权限设置为**读/写**。这将配置 Home Assistant 存储配置和日志的位置。
  - 为确保 Home Assistant 显示正确的时区，请在**环境**部分选择**添加**按钮，在**变量**字段中添加 `TZ`，并在值中添加您的时区（例如 `Europe/London`）。时区可在[此处](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)找到。
  - 在**网络**部分，将网络下拉菜单设置为 `host`。
- 选择**下一步**。
- 确保已勾选**向导完成后运行此容器**，然后选择**完成**。
- 您在 Docker 中的 Home Assistant 现在应该已经运行，并将通过 Docker 主机上的 8123 端口提供 Web 界面（这将是您的 Synology NAS 的 IP 地址 - 例如 `http://192.168.1.10:8123`）。

如果您使用的是内置防火墙，还必须将 8123 端口添加到允许列表中。您可以在**控制面板** > **安全性**中找到该设置，然后进入**防火墙**标签页。在**防火墙配置文件**下拉框旁选择**编辑规则**。创建一条新规则，在端口处选择**自定义**并添加 8123。您可以根据需要编辑来源 IP，或将其保留为默认的**所有**。操作应保持为**允许**。

要使用 Z-Wave USB 棒进行 Z-Wave 控制，Home Assistant Docker 容器需要额外的配置才能访问该 USB 棒。虽然有多种方法可以实现这一点，但截至撰写本文时，授予访问权限的最小权限方式只能通过终端执行。请参阅此页面了解如何配置 Synology NAS 的终端访问：

[https://www.synology.com/en-global/knowledgebase/DSM/help/DSM/AdminCenter/system_terminal](https://www.synology.com/en-global/knowledgebase/DSM/help/DSM/AdminCenter/system_terminal)

:::tip
[请参阅此页面了解如何通过 SSH 访问终端](https://www.synology.com/en-global/knowledgebase/DSM/tutorial/General_Setup/How_to_login_to_DSM_with_root_permission_via_SSH_Telnet)
:::

请按以下方式调整以下终端命令：

- 将 `/PATH_TO_YOUR_CONFIG` 替换为指向您要存储配置的文件夹 - 请确保保留 `:/config` 部分
- 将 `/PATH_TO_YOUR_USB_STICK` 替换为与您的 USB 棒路径相匹配的路径（对于大多数 Synology 用户，例如 `/dev/ttyACM0`）
- 将 `Australia/Melbourne` 替换为[您的时区](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)

在终端中运行它。

```bash
sudo docker run --restart always -d --name homeassistant -v /PATH_TO_YOUR_CONFIG:/config --device=/PATH_TO_YOUR_USB_STICK -e TZ=Australia/Melbourne --net=host {{ site.installation.container }}:stable
```

通过[按照此处的说明操作。](/home-assistant/integrations/zwave_js.md)完成 Z-Wave 配置的其余部分。

注意：要在 Synology NAS 上的 Docker 中更新您的 Home Assistant，您只需执行以下操作：

- 前往 **Container Manager** 应用并转到**映像**部分。
- 在映像中找到 `homeassistant/home-assistant` 并选择**更新**。
- 等待系统消息/通知出现，提示下载已完成（没有进度条）。
- 转到**容器**部分。
- 如果您的容器正在运行，请将其停止。
- 右键单击它并选择**操作** > **重置**。您不会丢失任何数据，因为所有文件都存储在您的配置目录中。
- 再次启动容器 - 它随后将使用新的 Home Assistant 映像启动。

注意：要在 Synology NAS 中重启您的 Home Assistant，您只需执行以下操作：

- 前往 **Container Manager** 应用并转到**容器**部分。
- 右键单击它并选择**操作** > **重新启动**。

:::note
如果您想在 Synology Docker 上的 Home Assistant 中使用 USB 蓝牙适配器或 Z-Wave USB 棒，这些说明并不能正确配置容器以访问 USB 设备。要在您的 Synology Docker Home Assistant 上配置这些设备，您可以按照 Phil Hawthorne 在[此处](https://philhawthorne.com/installing-home-assistant-io-on-a-synology-diskstation-nas/)提供的说明操作。
:::

### QNAP NAS

搭载 QTS 的 QNAP 支持 Docker，让您无需命令行即可使用 Docker 安装 Home Assistant。有关该套件的详细信息（包括兼容性信息，即您的 NAS 是否受支持），请参见 [https://www.qnap.com/solution/container_station/en/index.php](https://www.qnap.com/solution/container_station/en/index.php)。

步骤如下：

- 在您的 Qnap NAS 上安装 **Container Station** 套件。
- 启动 Container Station 并转到**创建容器**部分。
- 在 Docker Hub 中搜索映像 `homeassistant/home-assistant` 并选择**安装**。
- 选择 **stable** 版本并选择**下一步**。
- 选择您想要的容器名称（例如 `homeassistant`）。
- 选择**高级设置**。
- 在**共享文件夹**中选择**来自主机的卷** > **添加**，然后选择现有文件夹或添加新文件夹。装载点必须为 `/config`，以便 Home Assistant 将其用于配置和日志。
- 在**网络**中，将网络模式选择为**主机**。
- 为确保 Home Assistant 显示正确的时区，请转到**环境**标签页并选择加号，然后添加 `variable` = `TZ` & `value` = `Europe/London`，并选择[您所在的正确时区](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)。
- 选择**创建**。
- 稍等片刻，直到您的 NAS 创建完该容器。
- 您在 Docker 中的 Home Assistant 现在应该已经运行，并将通过 Docker 主机上的 8123 端口提供 Web 界面（这将是您的 Qnap NAS 的 IP 地址 - 例如 `http://192.xxx.xxx.xxx:8123`）。

注意：要在 Qnap NAS 上的 Docker 中更新您的 Home Assistant，您只需删除容器和映像，然后重新执行上述步骤（不要删除 `config` 文件夹）。

### 社区说明

请注意，一些用户报告在搭载 Container Station 3 的 ARM 架构 QNAP 系统（例如 TS-233）上创建 Home Assistant 容器时遇到问题。一种可能的解决方法是基于 YAML 文件的 **Docker compose** 方法（参见 **Docker compose** 部分）。在 QNAP Container Station 3 的用户界面中，可以通过前往**应用程序**部分并选择**创建**来使用该方法。随后系统会提示您输入 YAML 代码，您可以复制 **Docker compose** 部分所示的代码。请注意，需要以两种方式修改此代码：首先，添加第一行，内容为 `version: '3'`；其次，将文本 `/PATH_TO_YOUR_CONFIG` 替换为您的 NAS 系统上的有效路径，例如 `/share/Container/HomeAssistant/config`。

Home Assistant Container 运行后，应可通过 `http://<host>:8123` 访问 Home Assistant（将 <host> 替换为系统的主机名或 IP 地址）。您可以继续进行初始设置。

<a href="/home-assistant/getting-started/onboarding/" class="link-card next-step">
    <div class="material-card text">
        <p><iconify-icon inline icon=""></iconify-icon>&nbsp;&nbsp;Onboarding</p>
        <svg viewBox="0 0 24 24"><path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" /></svg>

```
</div>
```

</a>

### 重启 Home Assistant

如果您更改了配置，则必须重启服务器。为此您有 3 种选择。

1. 前往 [![Open Settings > System in your Home Assistant instance.](https://my.home-assistant.io/badges/system_dashboard.svg)](https://my.home-assistant.io/redirect/system_dashboard/)。在右上角，选择电源 \[mdi:power] 图标，选择**重启 Home Assistant**，然后选择**重启**。
2. 前往 [![Open Settings > Tools > Actions in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，选择**重启 Home Assistant** 动作(`homeassistant.restart`)，然后选择**执行动作**。
3. 从终端重启。

有关应用更改的其他方式（例如无需重启的快速重载），请参阅[重载、重启、重新启动和关闭](/home-assistant/common-tasks/general/restarting/index.md#which-option-to-use)。

### 留出时间进行正常关闭

当容器停止或重启时，Docker 会发送 `SIGTERM`，然后在超时后强制停止容器，默认超时为 10 秒。Home Assistant 可能需要更长时间来关闭其数据库。如果它在完成之前被停止，下次启动时会记录如下警告：

```txt
Ended unfinished session
The system could not validate that the sqlite3 database at //config/home-assistant_v2.db was shutdown cleanly
```

要给关闭过程更多时间，请增加超时时间：

超时是一个上限，而不是延迟：一旦 Home Assistant 退出，Docker 就会继续执行。

:::note
此设置在容器创建时生效，因此重启现有容器会保留其创建时的超时设置。在 `compose.yaml` 中更改该值后，`docker compose up -d` 会重新创建容器，因为其配置已发生更改。如果容器未被重新创建，请使用 `docker compose up -d --force-recreate`。使用 Docker CLI 时，请移除容器并使用新选项重新运行。
:::

### Docker compose

:::tip
`docker compose` 应该[已经安装](https://www.docker.com/blog/announcing-compose-v2-general-availability/)在您的系统上。如果没有，您可以[手动](https://docs.docker.com/compose/install/linux/)安装。
:::

随着 Docker 命令变得越来越复杂，切换到 `docker compose` 可能更为合适，并且支持在故障或系统重启时自动重启。创建一个 `compose.yaml` 文件：

```yaml
  services:
    homeassistant:
      container_name: homeassistant
      image: "{{ include.image | default: site.installation.container }}:{{ include.tag | default: 'stable' }}"
      volumes:
        - /PATH_TO_YOUR_CONFIG:/config
        - /etc/localtime:/etc/localtime:ro
        - /run/dbus:/run/dbus:ro
      restart: unless-stopped
      stop_grace_period: 60s
      privileged: true
      network_mode: host
      environment:
        TZ: Europe/Amsterdam
```

通过运行以下命令启动：

```bash
docker compose up -d
```

Home Assistant Container 运行后，应可通过 `http://<host>:8123` 访问 Home Assistant（将 <host> 替换为系统的主机名或 IP 地址）。您可以继续进行初始设置。

<a href="/home-assistant/getting-started/onboarding/" class="link-card next-step">
    <div class="material-card text">
        <p><iconify-icon inline icon=""></iconify-icon>&nbsp;&nbsp;Onboarding</p>
        <svg viewBox="0 0 24 24"><path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" /></svg>

```
</div>
```

</a>

### 暴露设备

要使用 Zigbee 或其他需要访问设备的集成，您需要将相应的设备映射到容器中。确保运行容器的用户具有访问 `/dev/tty*` 文件的正确权限，然后将设备映射添加到您的容器指令中：

### 优化

Home Assistant Container 使用替代的内存分配库 [jemalloc](http://jemalloc.net/)，以实现更好的内存管理和 Python 运行时加速。

由于所使用的 jemalloc 配置可能会在页大小大于 4K 的某些硬件（如某些特定的基于 ARM64 的 SoC）上引发问题，因此可以通过传入环境变量 `DISABLE_JEMALLOC`（任意值）来禁用它，例如：

错误消息 `<jemalloc>: Unsupported system page size` 是一个已知的迹象。

## 社区提供的指南

你可以在[社区论坛](https://community.home-assistant.io/tags/c/51/installation)上找到更多安装指南。

社区按原样提供这些指南。其中一些安装方法比本页介绍的方法功能更受限。由于平台限制，某些集成（integration）可能无法工作。
