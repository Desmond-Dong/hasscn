> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Linux

本页面介绍了在运行 Linux 的计算机上运行 Home Assistant 的两种方式：

- [虚拟机中的 Home Assistant Operating System](#install-home-assistant-operating-system)：您的计算机继续运行 Linux，而 Home Assistant Operating System 在其旁边的虚拟机中运行。
- [Home Assistant Container](#install-home-assistant-container)：使用 Home Assistant Container，Home Assistant 在您 Linux 系统上的容器中运行。例如，您可以使用 Docker。Container 安装类型不支持 应用。

如果您想将这台计算机专用于 Home Assistant，请改为直接在其上安装 Home Assistant Operating System。具体步骤请参阅 [Generic x86-64](/home-assistant/installation/generic-x86-64/index.md)。

## 安装 Home Assistant Operating System

前提条件：

- 在您的 Linux 计算机上安装一个虚拟机管理程序（hypervisor）。例如 VirtualBox 或 KVM。

### 下载合适的镜像

- [VirtualBox][vdi] (.vdi)
- [KVM][qcow2] (.qcow2)

下载镜像后，如有必要请将其解压。例如，如果它是 ZIP 文件，请将其解压。

### 创建并配置虚拟机

创建虚拟机时，请根据预期的工作负载分配内存和 CPU 资源。如果工作负载增加，您可以稍后增加这些资源。

虚拟机至少需要以下资源：

- 内存：2 GB RAM
- 处理器：2 个 vCPU

要创建虚拟机，请按照您所使用的虚拟机管理程序的说明操作：

### 启动您的虚拟机

1. 启动虚拟机。
   - 结果：Home Assistant Operating System 启动。这可能需要几分钟时间。
2. 在您计算机的浏览器中，访问 <a href="http://homeassistant.local" target="_blank">homeassistant.local</a>。

:::note
如果您的网络配置较为严格，您可能需要通过 <a href="http://homeassistant" target="_blank">homeassistant</a> 或 `http://X.X.X.X`（将 X.X.X.X 替换为您虚拟机的 IP 地址）来访问 Home Assistant。
:::

在 Home Assistant Operating System 安装完成并可访问后，您可以继续进行入门引导（onboarding）。

<a href="/home-assistant/getting-started/onboarding/" class="link-card next-step">
    <div class="material-card text">
        <p><iconify-icon inline icon=""></iconify-icon>&nbsp;&nbsp;Onboarding</p>
        <svg viewBox="0 0 24 24"><path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" /></svg>

```
</div>
```

</a>

[vdi]: https://github.com/home-assistant/operating-system/releases/download//haos_ova-.vdi.zip

[qcow2]: https://github.com/home-assistant/operating-system/releases/download//haos_ova-.qcow2.xz

## 安装 Home Assistant Container

以下说明适用于在您自行管理的容器环境中运行 Home Assistant Container 的安装方式。任何兼容 [OCI](https://opencontainers.org/) 的运行时都可以使用，但本指南将重点介绍使用 Docker 进行安装。

:::note
此安装类型**无法使用应用**。如果您想使用应用，则需要使用其他安装类型。推荐使用 Home Assistant Operating System。请查看[安装类型概览表](/home-assistant/installation/index.md#about-installation-types)以了解各类型之间的差异。
:::

:::important
<b>前提条件</b>
本指南假设您已经设置好操作系统并安装了容器运行时（如 Docker）。

如果您使用 Docker，则需要 Docker Engine 23.0.0 或更高版本。Docker _Desktop_ 无法使用；您必须使用 Docker _Engine_。
:::

### 平台安装

使用 Docker 安装非常简单。请调整以下命令，使得：

- `/PATH_TO_YOUR_CONFIG` 指向您希望存储配置并运行它的文件夹。请确保保留 `:/config` 部分。
- `MY_TIME_ZONE` 是一个 [tz 数据库名称](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)，例如 `TZ=America/Los_Angeles`。
- D-Bus 是可选的，但如果您计划使用[蓝牙集成](/home-assistant/integrations/bluetooth.md)，则是必需的。

  ```bash
    docker run -d \
      --name homeassistant \
      --privileged \
      --restart=unless-stopped \
      --stop-timeout 60 \
      -e TZ=MY_TIME_ZONE \
      -v /PATH_TO_YOUR_CONFIG:/config \
      -v /run/dbus:/run/dbus:ro \
      --network=host \
      {{ site.installation.container }}:{{ include.tag | default: 'stable' }}
  ```

````bash
    # 如果返回 "Image is up to date"，则可以到此为止
    docker pull {{ site.installation.container }}:{{ include.tag | default: 'stable' }}
    ```

```bash
    # 停止正在运行的容器
    docker stop homeassistant
    ```

```bash
    # 将其从 Docker 的容器列表中移除
    docker rm homeassistant
    ```

```bash
    # 最后，启动一个新容器
    docker run -d \
      --name homeassistant \
      --restart=unless-stopped \
      --stop-timeout 60 \
      --privileged \
      -e TZ=MY_TIME_ZONE \
      -v /PATH_TO_YOUR_CONFIG:/config \
      -v /run/dbus:/run/dbus:ro \
      --network=host \
      {{ site.installation.container }}:{{ include.tag | default: 'stable' }}
    ```

Home Assistant Container 运行后，应可通过 `http://<host>:8123` 访问 Home Assistant（将 <host> 替换为系统的主机名或 IP 地址）。您可以继续进行初始设置。

<a href="/home-assistant/getting-started/onboarding/" class="link-card next-step">
    <div class="material-card text">
        <p><iconify-icon inline icon=""></iconify-icon>&nbsp;&nbsp;Onboarding</p>
        <svg viewBox="0 0 24 24"><path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" /></svg>

    </div>
</a>

### 重启 Home Assistant

如果您更改了配置，则必须重启服务器。为此您有 3 种选择。

1. 前往 [![Open **Settings** > **System** in your Home Assistant instance.](https://my.home-assistant.io/badges/system_dashboard.svg)](https://my.home-assistant.io/redirect/system_dashboard/)。在右上角，选择电源 [mdi:power] 图标，选择**重启 Home Assistant**，然后选择**重启**。
2. 前往 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，选择**重启 Home Assistant** 动作(`homeassistant.restart`)，然后选择**执行动作**。
3. 从终端重启。

有关应用更改的其他方式（例如无需重启的快速重载），请参阅[重载、重启、重新启动和关闭](/home-assistant/common-tasks/general/restarting/#which-option-to-use)。

### 留出时间进行正常关闭

当容器停止或重启时，Docker 会发送 `SIGTERM`，然后在超时后强制停止容器，默认超时为 10 秒。Home Assistant 可能需要更长时间来关闭其数据库。如果它在完成之前被停止，下次启动时会记录如下警告：

```txt
Ended unfinished session
The system could not validate that the sqlite3 database at //config/home-assistant_v2.db was shutdown cleanly
````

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

## 故障排除

<details>
<summary>Home Assistant 在其他设备上无法打开</summary>

### 症状：Home Assistant 无法在其他设备上打开

您使用的是 Home Assistant Container。Home Assistant 可以在 Linux 计算机本身上打开，但无法在网络中其他设备的浏览器中打开。

#### 描述

许多 Linux 发行版会通过防火墙阻止传入连接。这样其他设备就无法通过 8123 端口访问 Home Assistant。

#### 解决方法

在您 Linux 计算机的防火墙中，允许 8123 端口上的传入 TCP 连接。具体操作方法取决于您的 Linux 发行版和防火墙。例如，在 Ubuntu 或 Debian 上使用 UFW 时，请输入以下命令：

```bash
sudo ufw allow 8123/tcp
```

</details>
