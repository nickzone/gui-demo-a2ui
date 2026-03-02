# A2UI Agent Demo

AI Agent 基于 Google A2UI 协议动态生成交互式 UI 的演示项目。

## 技术栈

- **Next.js 16** — App Router + Turbopack + React 19.2
- **AI SDK v6** — ToolLoopAgent + createAgentUIStreamResponse + useChat
- **A2UI Protocol v0.9** — Google 的 Agent-to-UI 声明式 JSON 协议
- **AG-UI Protocol** — Agent-User 交互协议，SSE 流式传输
- **E2B** — 安全隔离的云端代码执行沙箱
- **Tailwind CSS v4** — 原子化样式

## 架构

```
用户输入意图 → AI Agent (GPT-4o) → generate_ui tool → A2UI JSON Messages
                                                            ↓
                                                    SSE Stream (AG-UI)
                                                            ↓
                                            A2UI React Renderer → 原子 UI 组件
```

Agent 通过 `generate_ui` tool 输出符合 A2UI v0.9 协议的 JSON 消息（`createSurface`、`updateComponents`、`updateDataModel`），前端自定义 React 渲染器将消息解析为组件树并实时渲染。

## 支持的 A2UI 组件

| 类型 | 组件 |
|------|------|
| 布局 | Row, Column, List |
| 展示 | Text, Image, Icon, Divider |
| 交互 | Button, TextField, CheckBox, Slider, ChoicePicker |
| 容器 | Card, Tabs, Modal |

## 快速开始

```bash
# 安装依赖
npm install

# 配置环境变量
cp .env.example .env.local
# 编辑 .env.local，填入你的 OPENAI_API_KEY

# 启动开发服务器
npm run dev
```

打开 http://localhost:3000 即可使用。

## 环境变量

| 变量 | 必需 | 说明 |
|------|------|------|
| `OPENAI_API_KEY` | 是 | OpenAI API Key |
| `E2B_API_KEY` | 否 | E2B 沙箱 API Key（启用代码执行） |

## 预设 Demo

点击首页按钮可快速体验：

- **联系表单** — Card + TextField + Button 组件树
- **待办清单** — List + CheckBox + 数据绑定
- **用户档案** — Card + Image + TextField 布局
- **仪表盘** — Tabs + Card 多面板
- **执行代码** — E2B 沙箱运行 Python
- **登录页面** — TextField + CheckBox + Button 表单

## 项目结构

```
app/
  layout.tsx              # 根布局
  page.tsx                # 主页面
  api/chat/route.ts       # Agent 流式端点
lib/
  agent.ts                # ToolLoopAgent 配置
  tools/
    generate-ui.ts        # A2UI 消息生成 tool
    execute-code.ts       # E2B 代码执行 tool
  a2ui/
    types.ts              # A2UI 协议类型定义
    parser.ts             # JSONL 解析 + 数据绑定
    store.ts              # Surface 状态管理
components/
  chat.tsx                # Chat 界面
  a2ui/
    provider.tsx          # A2UI Context Provider
    renderer.tsx          # 组件映射渲染器
    surface.tsx           # Surface 级渲染
    atoms/                # 原子 UI 组件
    layout/               # 布局组件
```

## License

MIT
