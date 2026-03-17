# CanFishWiki WebGL 技术方案（WebGL-First）

- 任务ID：JJC-20260316-001
- 版本：v1.0
- 日期：2026-03-17
- 目标：在浏览器内以原生 WebGL 能力实现可交互“渔缸 + 鱼群行为 + 习性展示”MVP

---

## 1. 技术决策（结论先行）

**主路线：Three.js + React Three Fiber（底层 WebGL）**

- 渲染：Three.js（WebGLRenderer）
- 框架：React + Next.js（已有）
- 3D编排：@react-three/fiber + @react-three/drei
- 行为模拟：Boids（CPU版起步，预留 GPU/GPGPU 升级）
- 数据来源：本地 `/api/species` + 后续接入真实鱼类数据

> 选择理由：开发效率与可控性能平衡最好，且能直接落地到现有项目结构。

---

## 2. 架构总览

```text
apps/web
├─ app/
│  ├─ page.tsx                     # 首页容器
│  └─ api/species/route.ts         # 本地鱼种接口（当前可用）
├─ components/
│  ├─ aquarium/
│  │  ├─ AquariumCanvas.tsx        # Canvas 根
│  │  ├─ AquariumScene.tsx         # 场景组装（光照/水体/边界）
│  │  ├─ FishSchool.tsx            # 鱼群管理（Boids）
│  │  ├─ FishInstance.tsx          # 单鱼实例
│  │  ├─ TankGlass.tsx             # 鱼缸容器
│  │  └─ Bubbles.tsx               # 气泡粒子
│  ├─ panels/
│  │  ├─ SpeciesPanel.tsx          # 鱼种信息面板
│  │  └─ SimControlPanel.tsx       # 交互控制（温度/时段/密度）
│  └─ ui/
├─ shaders/
│  ├─ water.frag.glsl
│  ├─ water.vert.glsl
│  └─ caustics.frag.glsl
└─ lib/
   ├─ boids.ts                     # Boids核心逻辑
   ├─ sim-config.ts                # 仿真参数
   └─ species-map.ts               # 鱼种行为参数映射
```

---

## 3. MVP 范围（2周）

### 必做（P0）
1. WebGL 渔缸场景（可旋转/缩放）
2. 3个鱼种（Walleye/Pike/Bass）的模型或占位体
3. Boids 鱼群行为（分离/对齐/凝聚）
4. 交互控制：
   - 鱼群数量
   - 游速
   - 日夜切换（影响活跃度）
5. 点击鱼 -> 右侧习性卡片

### 可选（P1）
- 水体波纹 shader
- 气泡/悬浮粒子
- 简版焦散（caustics）

### 暂不做（P2）
- 流体级水动力
- GPU boids
- VR/AR

---

## 4. 3D 资源策略

## 4.1 模型来源
- 第一优先：Sketchfab（可商用/CC许可明确）
- 第二优先：Smithsonian/机构开源资产
- 第三优先：后续外包高精模型替换

## 4.2 资产标准
- 格式：`.glb`
- 单模型体积目标：`< 1MB`
- 面数：移动端建议 `< 20k tris/鱼`
- 必备字段：
  - slug
  - source
  - license
  - author
  - scale

---

## 5. 渲染与性能策略

1. 默认 WebGLRenderer（不依赖 WebGPU）
2. 帧率目标：
   - 桌面端 ≥ 50fps
   - 中端移动 ≥ 30fps
3. 优化策略：
   - `frameloop="demand"` + 交互触发重绘
   - `InstancedMesh` 渲染鱼群
   - LOD（近中远三档）
   - 纹理压缩（KTX2/Basis 可后续引入）
   - 透明材质最小化（减少 overdraw）

---

## 6. 交互设计（易用优先）

- 左侧：渔缸视图（主舞台）
- 右侧：信息与控制面板
- 交互动作：
  1. 鼠标拖拽旋转
  2. 滚轮缩放
  3. 点击鱼显示习性
  4. 滑条调节仿真参数

### 控件清单
- Fish Count（10~200）
- Swim Speed（0.2~3.0）
- Time Of Day（day/night）
- Aggression（低/中/高）

---

## 7. 数据模型（前端仿真）

```ts
export type SpeciesProfile = {
  slug: string;
  name: string;
  seasonPeak: string;
  habitat: string;
  sim: {
    maxSpeed: number;
    neighborRadius: number;
    separationWeight: number;
    alignmentWeight: number;
    cohesionWeight: number;
  };
};
```

---

## 8. 实施步骤

## 第1阶段（1-2天）
- 建 `components/aquarium` 目录
- 上线 `AquariumCanvas` 与 `AquariumScene`
- 用几何体替代鱼模型先跑通

## 第2阶段（3-5天）
- 接入真实鱼模型（3种）
- 实装 `boids.ts`
- 加控制面板

## 第3阶段（2-3天）
- 点击鱼信息卡
- 日夜切换与行为参数联动
- 性能调优

## 第4阶段（1天）
- 文档、截图、演示脚本

---

## 9. 风险与规避

1. **模型授权不清**：统一记录 license 清单，未明确授权不入库
2. **移动端卡顿**：限制鱼群上限 + LOD + 降级渲染
3. **视觉“像游戏不像产品”**：保守UI，信息面板优先可读性

---

## 10. 验收标准

- 打开页面 3 秒内出现 3D 场景
- 可以稳定显示至少 50 条鱼
- 点击任意鱼可展示习性信息
- 控制面板参数生效可见
- `/api/species` 与前端联动正常

---

## 11. 下一步（建议立即执行）

1. 先实现 `AquariumCanvas.tsx + boids.ts` 最小闭环
2. 接入 3 个真实模型
3. 增加“温度/时段 -> 活跃度”映射
4. 出第一版演示视频（30秒）

