# LabTalk

博士生导师沟通准备与复盘 Agent。当前仓库是可导入 Eazo Creator 的静态产品骨架，基于 Eazo 官方 Next.js 技术约束构建。

## 当前完成

- 移动端优先的六个页面：首页、准备、导师模拟、作战卡、会后复盘、导师画像
- 固定业务状态机与合法转换函数
- 静态演示案例和完整导航
- EazoProvider 根级接入
- `/api/health` 健康检查
- Eazo、AI 和数据库环境变量模板

## 本地启动

```bash
bun install
cp .env.example .env.local
bun dev
```

然后打开 `http://localhost:3000`。

## Eazo 导入前检查

```bash
bun run lint
bun run typecheck
bun run build
```

## 下一阶段

1. 接入 Eazo Auth 用户同步
2. 增加 PostgreSQL + Drizzle Schema
3. 实现澄清、导师模拟、幕后教练、作战卡和会后复盘 API
4. 增加 MCP 只读工具与真实用户验证

## 隐私边界

- 默认使用导师别名
- 不鼓励输入未公开原始科研数据
- 不将模拟结果描述为真实导师行为预测
