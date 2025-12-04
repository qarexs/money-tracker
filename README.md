# money-tracker

这是一个基于 Vue 3、TypeScript 和 Vite 构建的开源项目，旨在提供一个简单易用的个人财务管理工具。用户可以使用它来跟踪收入和支出，管理账户和分类，并通过图表可视化财务数据。

## 技术栈

- **Vue 3**：用于构建用户界面的渐进式 JavaScript 框架。
- **TypeScript**：为项目提供强类型检查和更好的开发体验。
- **Vite**：快速的前端构建工具，提供即时的热更新和快速的构建速度。
- **Pinia**：用于状态管理。
- **Vue Router**：用于处理应用内的导航。
- **Tailwind CSS**：用于快速构建现代化的响应式用户界面。

## 功能特性

- 添加和管理财务记录（收入和支出）。
- 管理账户和分类。
- 通过图表（如饼图）可视化财务数据。
- 使用本地存储（或模拟的本地数据库）持久化数据。

## 安装与运行

1. 克隆仓库：

   ```bash
   git clone https://gitee.com/arrexs/money-tracker.git
   ```

2. 进入项目目录并安装依赖：

   ```bash
   cd money-tracker
   npm install
   ```

3. 运行项目：

   ```bash
   npm run dev
   ```

   这将启动开发服务器，并在浏览器中打开应用。

## 目录结构

- `src/App.vue`：应用的根组件。
- `src/main.ts`：应用的入口文件，创建 Vue 应用实例。
- `src/components/`：存放可复用的 Vue 组件。
- `src/views/`：存放页面级别的 Vue 组件。
- `src/stores/`：使用 Pinia 实现的状态管理模块。
- `src/router/index.ts`：定义应用的路由。
- `src/services/`：数据服务层，处理数据获取和存储。
- `src/models/types.ts`：定义应用中使用的类型。
- `src/db/index.ts`：模拟的本地数据库或数据存储逻辑。
- `src/assets/`：存放静态资源，如图片。
- `src/style.css`：全局样式文件。
- `tailwind.config.js`：Tailwind CSS 的配置文件。

## 贡献

欢迎贡献代码和提出建议！请先阅读项目的 [贡献指南](CONTRIBUTING.md)（如果存在），然后提交 Pull Request 或报告问题。

## 许可证

该项目使用 MIT 许可证。详情请查看 [LICENSE](LICENSE) 文件。