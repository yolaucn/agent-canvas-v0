# Agent Canvas v0

一个基于 React Flow 的可视化 AI 智能体工作流编辑器，支持拖拽节点、连线和编辑节点数据。

## 🚀 功能特性

- **可视化节点编辑**: 通过拖拽方式创建和连接不同类型的节点
- **多种节点类型**: 支持输入、LLM、工具和输出四种节点类型
- **实时编辑**: 双击节点可在右侧面板实时编辑节点属性
- **流程连接**: 支持节点间的连线，构建完整的工作流
- **状态管理**: 使用 Zustand 进行全局状态管理
- **响应式设计**: 适配不同屏幕尺寸

## 🛠️ 技术栈

- **前端框架**: React 19 + TypeScript
- **构建工具**: Vite
- **流程图库**: React Flow
- **状态管理**: Zustand
- **样式**: CSS-in-JS
- **代码规范**: ESLint + TypeScript ESLint

## 📦 安装和运行

### 环境要求

- Node.js >= 16
- npm 或 yarn

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 `http://localhost:5173` 查看应用

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

### 代码检查

```bash
npm run lint
```

## 🎯 使用说明

1. **添加节点**: 从左侧节点面板拖拽节点到画布
2. **连接节点**: 拖拽节点的连接点创建连线
3. **编辑节点**: 双击节点在右侧检查器中编辑属性
4. **重置画布**: 点击检查器中的 Reset 按钮清空画布

### 节点类型

- **Input**: 用户输入/参数节点
- **LLM**: 大语言模型调用节点
- **Tool**: 外部工具/接口节点
- **Output**: 最终输出展示节点

## 📁 项目结构

```
src/
├── components/          # React 组件
│   ├── Canvas.tsx      # 主画布组件
│   ├── Inspector.tsx   # 属性检查器
│   ├── NodePalette.tsx # 节点面板
│   └── nodes/          # 节点组件
│       └── AgentNode.tsx
├── store/              # 状态管理
│   └── agentCanvasStore.ts
├── App.tsx             # 主应用组件
└── main.tsx           # 应用入口
```

## 🔮 开发计划

- **Week 1** (当前): 拖拽节点 + 连线 + 编辑节点数据 ✅
- **Week 2** (计划): 添加节点状态、输出、错误信息和执行时间，实现"Run执行"功能

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License
