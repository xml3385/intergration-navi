## 简介

矿山云智能管控平台前端

## 安装使用

- 安装依赖

```bash
pnpm install

```

- 运行

```bash
pnpm dev

```

- 打包

```bash
pnpm build

```

## Git 贡献提交规范

  - `feat` 增加新功能
  - `fix` 修复问题/BUG
  - `style` 代码风格相关无影响运行结果的
  - `perf` 优化/性能提升
  - `refactor` 重构
  - `revert` 撤销修改
  - `test` 测试相关
  - `docs` 文档/注释
  - `chore` 依赖更新/脚手架配置修改等
  - `workflow` 工作流改进
  - `ci` 持续集成
  - `types` 类型定义文件更改
  - `wip` 开发中

## 部署上线指南

本指南详细说明了该前端项目如何进行线上部署。项目主要采用 Kubernetes (K8s) 进行容器化部署。

### 1. 前置条件

在进行部署之前，请确保您的部署环境（或本地机器）已具备以下条件和工具：

- **基础环境**：安装有 `Node.js` 和 `pnpm`。
- **容器与集群工具**：
  - 已安装 `Docker` 并能够执行 `docker build`、`docker push` 等命令。
  - 已安装 `kubectl` 命令行工具。
- **网络与权限访问**：
  - 能够访问内部代码仓库：`http://10.10.61.27:9099`。
  - 能够访问并登录内部镜像仓库（Harbor）：`dockerhub.kubekey.local`。
  - 具备操作 Kubernetes 集群中 `mine-intergration` 命名空间的权限。

### 2. 配置文件说明与修改

在部署前，您需要检查和修改位于 `deploy` 目录下的相关配置文件：

- **`deploy/intergration-ui-configMap.yml` (Nginx 配置)**：
  该文件包含了项目反向代理及 Nginx 的配置信息。请根据实际后端服务地址修改其中的 `proxy_pass` 配置，例如：
  - `/analysis/` 转发地址（默认为 `http://10.5.1.200:30010/`）
  - `/chat/` 转发地址（默认为 `http://10.5.1.200:7861/chat/`）
  如果您修改了该文件，需要通过以下命令在 K8s 中使其生效：
  ```bash
  kubectl apply -f deploy/intergration-ui-configMap.yml --kubeconfig=deploy/admin.conf
  ```

- **`deploy/admin.conf` (Kubernetes 凭证)**：
  这是用于连接和操作目标 K8s 集群的证书文件，请确保该文件具有正确的集群访问权限信息。后续的部署命令默认会指定使用此凭证。

### 3. 手动完整部署步骤

如果需要进行手动构建和部署，请依次执行以下步骤：

**步骤一：构建前端项目代码**
```bash
# 配置淘宝镜像源加快依赖下载（可选）
pnpm config set registry https://registry.npmmirror.com/

# 安装依赖并打包
pnpm install
pnpm build
```

**步骤二：构建与推送 Docker 镜像**
打包完成后，产物会生成在 `dist` 目录。接下来构建 Nginx 镜像：
```bash
# 定义镜像名称和标签
APP_NAME="mine-intergration-ui"
REGISTRY="dockerhub.kubekey.local/mine-intergration"

# 构建镜像
docker build -t ${APP_NAME}:latest -f Dockerfile .

# 登录内部镜像仓库 (请替换为实际用户名和密码)
docker login dockerhub.kubekey.local -u "<您的用户名>" -p "<您的密码>"

# 为镜像打标签并推送至仓库
docker tag ${APP_NAME}:latest ${REGISTRY}/${APP_NAME}:latest
docker push ${REGISTRY}/${APP_NAME}:latest
```

**步骤三：发布更新到 Kubernetes 集群**
确认 `deploy/intergration-ui.yml` 中的 `image` 地址与您刚才推送的镜像地址一致。

```bash
# 如果是首次部署，执行：
kubectl apply -f deploy/intergration-ui.yml --kubeconfig=deploy/admin.conf

# 如果是更新版本，执行滚动重启（不停机更新）：
kubectl rollout restart deployment ui-deployment -n mine-intergration --kubeconfig=deploy/admin.conf
```

### 4. 自动化部署 (Jenkins Pipeline)

项目已经在 `deploy` 目录下内置了 `pipeline {.groovy` 文件，支持通过 Jenkins 实现自动化部署流程（CI/CD）。

该 Pipeline 主要包含以下阶段：
1. **拉取代码 (clone code)**：从内部 Git 仓库拉取 master 分支最新代码。
2. **编译打包 (vite build)**：执行 `pnpm install` 与 `pnpm build`。
3. **构建镜像并推送 (build image - ui)**：自动使用配置好的 Harbor 凭证构建 Docker 镜像，并推送至 `dockerhub.kubekey.local/mine-intergration/mine-intergration-ui:latest`。
4. **滚动更新 (rolling update application)**：通过 `kubectl rollout restart` 在 K8s 集群中触发服务热更新。

要使用该自动化流程，您只需在 Jenkins 中创建一个 Pipeline 任务，并指定其读取该 `.groovy` 脚本即可。
