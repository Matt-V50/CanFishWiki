# CanFishWiki — 产品设计完整文档 v1.1
> 任务ID: JJC-20260316-001 | 更新: 2026-03-16

---

## 一、项目概述

### 产品定位
面向加拿大休闲钓鱼者的**鱼类习性知识平台**，提供"看懂鱼、找到鱼、钓到鱼"的一站式体验。

### 核心差异化
> "FishAngler tells you *where* to fish. CanFishWiki teaches you *why* the fish is there."

现有竞品（FishAngler、FishingBC App）侧重钓点记录和法规查询，**无3D教育内容**。
CanFishWiki 填补这一空白，以**3D沉浸 × 习性教育 × 行为模拟**三角差异建立护城河。

---

## 二、市场背景

| 指标 | 数据 | 来源 |
|------|------|------|
| 加拿大注册钓鱼者 | 约 **320万人** | DFO 2020调查 |
| 钓鱼装备市场规模 | **USD 6.372亿** | 2024年 |
| 装备市场预测 | **USD 7.415亿** | 2030年 |
| 装备进口增速 | **+20.38%** | 2023→2024 |
| 装备市场CAGR | **5.85%** | 2020-2024 |
| BC省钓鱼经济贡献 | CAD 11.6亿支出 | 2023年 |
| 安大略活跃钓鱼者 | **116万人** | 2020年 |

### 省级执照数据
- BC省: 333,478张（2023-24，同比+10%）
- 艾伯塔: ~25万张/年，执照收入约 CAD 850万
- 马尼托巴: ~19万张/年

---

## 三、目标用户

| 用户类型 | 需求 | 平台价值 |
|---------|------|---------|
| 新手钓鱼者 | 不知道鱼在哪/为什么在那 | 图鉴+地图+习性解释 |
| 中级钓鱼者 | 想提升技术，理解鱼的行为 | 习性模拟Lab |
| 自然爱好者/学生 | 加拿大鱼类科普 | 3D图鉴 |
| 钓具商家 | 精准内容营销 | 广告/赞助位 |

---

## 四、核心鱼种数据库（Phase 1 覆盖）

### 主要淡水鱼种习性速览

| 鱼种 | 分布省份 | 栖息偏好 | 最佳摄食时段 | 活跃季节 | 钓法重点 |
|------|--------|---------|------------|---------|---------|
| **Walleye 梭鱼** | 全国（ON/MB/SK为主）| 深水岩礁、水草边缘、底层 | 黄昏/黎明/阴天 | 春秋最旺 | 底层慢拖，夜钓效果佳 |
| **Northern Pike 白斑狗鱼** | 全国 | 浅水水草、湾口伏击 | 全天，清晨最活跃 | 全年（冬季变慢）| 大饵快速牵引，触发攻击反应 |
| **Smallmouth Bass** | ON/QC/BC | 清凉岩礁、砾石底 | 清晨傍晚 | 春秋 | 底部 crayfish 仿饵，慢速 |
| **Largemouth Bass** | ON南部/QC | 暖浅水水草、沉木、码头 | 早5-8am / 晚6-9pm | 夏季产卵后活跃 | 表层饵（清晨）/ 水草边 jig |
| **Rainbow Trout 虹鳟** | BC/AB/ON | 冷清溪流、高山湖 | 全天，低温时更活跃 | 春产卵期高峰 | 飞钓/旋转饵 |
| **Brook Trout 溪鳟** | ON/大西洋省份 | 冷清小溪、避暑深潭 | 春秋最活跃 | 春秋 | 细线轻饵，自然漂流 |
| **Lake Trout 湖红点鲑** | 北部各省深湖 | 冷深水（15m+） | 春秋浅水，夏季深水 | 冬钓极佳 | 深水trolling |
| **Pacific Salmon 太平洋鲑** | BC | 近海→河口→上游产卵 | 洄游期全天 | 夏秋洄游 | 弄潮/飞钓/旋转饵 |
| **Yellow Perch 黄鲈** | 全国 | 水草区中层 | 早晨 | 夏秋 | 小饵钩，适合新手 |
| **Muskellunge 大梭鱼** | ON/QC | 清水大湖、深区 | 黄昏 | 秋季最活跃 | 大型 jerkbait，极度耐心 |

### 核心习性机制（用于3D模拟）

**Walleye（梭鱼）**
- 侧线极度灵敏，可感知微弱水压变化
- 眼睛特殊结构（tapetum lucidum）适合弱光，因此黄昏/阴天最活跃
- 白天沉底躲避强光，可用水层剖面图直观展示

**Northern Pike（白斑狗鱼）**
- 典型伏击型猎手：静止→爆发冲刺（0.6m距离内出击）
- 利用水草/沉木作掩体，不主动追逐猎物
- 模拟重点：等待→触发→攻击的行为序列

**Salmon（三文鱼）**
- 嗅觉导航回natal river（化学信号识别出生地溪流）
- 洄游中停止摄食，靠能量储备驱动（对饵料反应是攻击性而非摄食）
- 适合做洄游路径动画（海洋→河口→上游产卵地）

---

## 五、产品架构（完整版）

```
CanFishWiki
├── 🗺️  加拿大鱼类地图
├── 📖  鱼类图鉴
│    └── 单鱼种页面（3D模型 + 习性卡 + 季节日历）
├── 🎮  习性模拟实验室
│    ├── 场景A: 摄食行为
│    ├── 场景B: 洄游路径
│    ├── 场景C: 鱼群行为（Boids）
│    └── 场景D: 水层剖面图
├── 🎣  钓法指南
├── 📜  法规查询
└── 👥  社区（钓获记录 + 钓点分享）
```

---

## 六、MVP 优先级排序（0–3个月）

### Phase 0（第1个月）：可发布Demo

| 功能 | 交付物 | 优先级 |
|------|--------|--------|
| 鱼类图鉴（静态） | 10种核心鱼种，习性卡+图片 | P0 |
| 单鱼3D展示 | Walleye完整3D模型，可旋转/缩放/热区标注 | P0 |
| 基础地图 | 按省份筛选鱼类分布 | P0 |
| 季节行为日历 | 四季活跃度+水层可视化 | P0 |
| SEO框架 | Next.js SSG，首屏<2s | P0 |

月末里程碑：公开Demo，可发 Product Hunt / Reddit r/fishing

### Phase 1（第2个月）：3D差异化建立

| 功能 | 交付物 | 优先级 |
|------|--------|--------|
| 3D图鉴扩展 | 30种鱼3D模型，含解剖热区标注 | P0 |
| 习性模拟Lab v1 | 摄食行为模拟（单场景 Three.js）| P1 |
| 水层剖面图 | 湖泊垂直剖面，季节动态 | P0 |
| 钓法指南（静态）| 鱼种×季节推荐 | P1 |
| 邮件订阅 | 早期用户留存 | P1 |

月末里程碑：Product Hunt发布，目标500 upvotes

### Phase 2（第3个月）：留存与数据完善

| 功能 | 交付物 | 优先级 |
|------|--------|--------|
| 法规查询 | DFO数据接入，按省/鱼种 | P0 |
| 洄游路径动画 | 三文鱼洄游3D动画 | P1 |
| 社区基础 | 钓获上报（鱼种/重量/地点/图片）| P1 |
| 全文搜索 | 鱼种+地点搜索 | P0 |
| PWA支持 | 移动端离线访问基础 | P1 |

月末里程碑：MAU 2000+，开始数据飞轮

### MVP明确不做（3个月内）
- ❌ 实时水温/气象数据接入
- ❌ 鱼群AI行为模拟（Phase 3）
- ❌ 社区论坛
- ❌ 移动原生App

---

## 七、技术架构

### 7.1 前端技术栈

```
框架:       Next.js 14+ (App Router, SSG/SSR混合)
3D引擎:     Three.js + React Three Fiber (R3F) + @react-three/drei
地图:       Mapbox GL JS
状态管理:   Zustand
样式:       Tailwind CSS
动画:       Framer Motion (UI) + useFrame (3D)
```

### 7.2 R3F 核心组件结构

```jsx
// 鱼种展示组件
<FishViewer fishId="walleye">
  <Canvas 
    camera={{ position: [0, 0, 3] }}
    frameloop="demand"          // 按需渲染，节省资源
    dpr={[1, 2]}               // 自适应设备像素比
  >
    <Suspense fallback={<LoadingFish />}>
      <Environment preset="underwater" />
      <FishModel 
        url="/models/walleye.glb"      // gltfpack压缩后 < 1MB
        annotations={anatomyHotspots}  // 解剖标注热区
      />
      <OrbitControls autoRotate autoRotateSpeed={0.5} />
      <PerformanceMonitor               // 自适应性能降级
        onDecline={() => setQuality(0.5)} 
        onIncline={() => setQuality(1)} 
      />
    </Suspense>
  </Canvas>
  <HotspotPanel />
  <SeasonToggle />
</FishViewer>
```

### 7.3 性能优化策略

| 优化项 | 方案 |
|-------|------|
| 模型压缩 | `gltfpack` 压缩70%，目标单模型<1MB |
| 按需渲染 | `frameloop="demand"` 减少空闲GPU消耗 |
| 实例化渲染 | 鱼群模拟用 `InstancedMesh`，单次draw call |
| LOD | 近处高模/远处低模，`@react-three/drei LOD` |
| 懒加载 | 进入视口才加载3D模型，`useGLTF.preload()` 后台预加载 |
| 移动端降级 | 检测WebGL性能，低端设备降级为360°图片 |
| 动画优化 | `useFrame` 中直接修改ref，避免setState触发重渲染 |

### 7.4 习性模拟Lab — Boids算法（鱼群）

```typescript
// Craig Reynolds Boids 三规则
interface BoidSimConfig {
  fishId: string;
  season: 'spring' | 'summer' | 'fall' | 'winter';
  schoolSize: number;
  // 三规则权重
  separationWeight: number;   // 分离：避免碰撞
  alignmentWeight: number;    // 对齐：与邻鱼同向
  cohesionWeight: number;     // 聚合：朝群体中心靠近
  // 鱼种特异参数
  fearResponse: {
    triggerRadius: number;    // 感知捕食者距离
    fleeSpeed: number;        // 逃跑速度
    panicDuration: number;    // 恐慌持续时间(ms)
  };
  feedingBurst: {
    probability: number;      // 每帧触发摄食概率
    targetDepth: number;      // 摄食偏好水深
    surgeDuration: number;    // 冲刺持续时间
  };
}
```

### 7.5 后端技术栈

```
框架:        Node.js + Fastify (或 Python FastAPI)
数据库:      PostgreSQL + PostGIS（地理数据）
缓存:        Redis（法规查询、地图tile缓存）
文件存储:    Cloudflare R2（3D模型CDN）
搜索:        Meilisearch（全文搜索）
部署:        Vercel (前端) + Railway/Render (后端API)
```

---

## 八、数据库Schema（核心表）

```sql
-- 鱼种主表
CREATE TABLE fish (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug            VARCHAR(100) UNIQUE NOT NULL,  -- "walleye"
  common_name_en  VARCHAR(100) NOT NULL,
  common_name_fr  VARCHAR(100),                  -- 加拿大双语
  scientific_name VARCHAR(150) NOT NULL,
  avg_length_cm   FLOAT,  max_length_cm FLOAT,
  avg_weight_kg   FLOAT,  max_weight_kg FLOAT,
  model_url       VARCHAR(500),                  -- CDN .glb路径
  model_source    VARCHAR(100),                  -- "smithsonian"|"meshy"|"custom"
  habitat_type    TEXT[],                        -- ["freshwater","brackish"]
  water_temp_min  FLOAT,  water_temp_max FLOAT,
  depth_min_m     FLOAT,  depth_max_m FLOAT,
  description     TEXT,
  fun_facts       TEXT[],
  iucn_status     VARCHAR(50),
  published       BOOLEAN DEFAULT false,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- 季节行为表
CREATE TABLE fish_behavior (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  fish_id         UUID REFERENCES fish(id),
  season          VARCHAR(10) CHECK (season IN ('spring','summer','fall','winter')),
  activity_level  SMALLINT CHECK (activity_level BETWEEN 1 AND 5),
  feeding_time    TEXT[],       -- ["dawn","dusk"]
  feeding_layer   TEXT[],       -- ["surface","mid","bottom"]
  depth_preference FLOAT,
  water_temp_ideal FLOAT,
  swim_speed      FLOAT,        -- m/s（供3D模拟使用）
  school_tendency FLOAT,        -- 0-1 聚群倾向（供Boids使用）
  migration_active BOOLEAN,
  UNIQUE (fish_id, season)
);

-- 地理分布表（PostGIS）
CREATE TABLE waterbody (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name         VARCHAR(200) NOT NULL,
  name_fr      VARCHAR(200),
  type         VARCHAR(50),     -- "lake"|"river"|"reservoir"
  province_code CHAR(2),
  geom         GEOMETRY(Point, 4326),
  area_km2     FLOAT
);

CREATE TABLE fish_distribution (
  fish_id       UUID REFERENCES fish(id),
  province_code CHAR(2) NOT NULL,
  waterbody_id  UUID REFERENCES waterbody(id),
  abundance     VARCHAR(20) CHECK (abundance IN ('rare','uncommon','common','abundant')),
  native        BOOLEAN,
  PRIMARY KEY (fish_id, province_code)
);

-- 法规表
CREATE TABLE regulation (
  fish_id         UUID REFERENCES fish(id),
  province_code   CHAR(2) NOT NULL,
  season_open     DATE,  season_close DATE,
  daily_limit     SMALLINT,
  size_limit_min_cm FLOAT,
  possession_limit  SMALLINT,
  special_rules   TEXT,
  source_url      VARCHAR(500),
  effective_year  SMALLINT,
  PRIMARY KEY (fish_id, province_code, effective_year)
);

-- 用户钓获记录
CREATE TABLE catch_log (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL,
  fish_id     UUID REFERENCES fish(id),
  caught_at   TIMESTAMPTZ DEFAULT NOW(),
  location    GEOMETRY(Point, 4326),
  weight_kg   FLOAT,
  length_cm   FLOAT,
  photo_url   VARCHAR(500),
  released    BOOLEAN DEFAULT true,
  notes       TEXT
);
CREATE INDEX idx_catch_log_location ON catch_log USING GIST(location);
```

---

## 九、3D模型获取策略

| 阶段 | 来源 | 成本 | 适用 |
|------|------|------|------|
| Phase 0 | Smithsonian 3D / Sketchfab CC0 | 免费 | 5-10种旗舰鱼种 |
| Phase 1 | Meshy.ai / Tripo3D AI生成 | ~$0.2/个 | 批量扩展至30种 |
| Phase 2+ | 专业3D艺术家外包 | $200-800/条 | 替换低质旗舰模型 |

**Smithsonian 3D推荐搜索词**: "fish", "bass", "trout", "salmon"（博物馆级扫描，CC0授权）

---

## 十、用户旅程（新用户首访）

**场景**: Jake，34岁，安大略省，Google搜索 "largemouth bass feeding time summer Ontario"

```
Google搜索结果（目标Top3有机排名）
    ↓ 点击
鱼种详情页（<2秒加载）
├── 3D模型自动旋转 ← WOW时刻#1
├── 夏季行为摘要（3行快读）
│   · 活跃度 ★★★★☆
│   · 最佳时段: 清晨5-8am / 傍晚6-9pm
│   · 水深: 1.5-3m（水草边缘）
    ↓ 探索
热区标注交互（点击侧线器官）
├── "侧线能感知水压变化，这就是为什么Bass总在水草边缘"
└── ← WOW时刻#2：理解了"为什么"
    ↓ 深入
习性模拟Lab
├── Three.js水下场景
├── 滑动时间轴 → 6am时刻 → 鱼群激活冲向水面
└── ← WOW时刻#3："我昨天失败的原因找到了！"
    ↓ 实用化
钓法推荐 + 安大略省法规
├── ①清晨topwater lure ②水草边jig ③避开正午
└── 最小尺寸30cm · 开放季 May1–Nov30
    ↓ 留存
钓获记录引导 + 邮件订阅（每周鱼情通报）
```

**体验KPI目标**

| 指标 | 目标 |
|------|------|
| 首屏加载 | < 2s |
| 3D模型首次渲染 | < 3s（glTF < 1MB）|
| 首访停留时长 | > 3分钟 |
| 邮件订阅转化率 | > 5% |
| 页面/次访问 | > 2.5 |

---

## 十一、SEO护城河策略

长尾关键词矩阵（每个鱼种×省份×季节）：
- `"walleye Ontario spring spawning habitat"`
- `"northern pike feeding behavior Manitoba"`
- `"largemouth bass summer depth preference"`

飞轮效应：
```
鱼种页SSG → Google收录 → 自然流量
→ 用户贡献钓获数据 → 内容更丰富 → 更好排名 → 更多流量
```

---

## 十二、商业化路径

| 路径 | 预计收入 | 实施时间 |
|------|---------|---------|
| 装备导购联盟（Amazon/Bass Pro）| 低门槛启动 | Phase 0 |
| 省级许可证代购（官方接口）| 按转化收费 | Phase 1 |
| Pro会员（高级图层、离线、详细模拟）| $4.99-9.99/月 | Phase 2 |
| 钓鱼旅游Lodge引流 | B端广告合作 | Phase 3 |
| 装备品牌数据洞察 | B端数据报告 | Phase 3 |

---

## 十三、竞品对比

| 维度 | FishAngler | FishingBC | iNaturalist | **CanFishWiki** |
|------|-----------|----------|------------|----------------|
| 3D鱼类内容 | ❌ | ❌ | ❌ | ✅ 核心差异 |
| 习性教育深度 | 浅 | 无 | 有限 | ✅ 深度+模拟 |
| 行为模拟 | ❌ | ❌ | ❌ | ✅ 独家 |
| 全加拿大覆盖 | UGC | BC only | ✅ | ✅ |
| 法规查询 | 部分 | ✅ | ❌ | ✅ 全国 |
| SEO友好 | 一般 | 一般 | 好 | ✅ SSG优先 |

---

## 十四、数据来源

| 数据 | 来源 | 接入方式 |
|------|------|---------|
| 鱼种基础信息 | FishBase API / ITIS | REST API |
| 省份分布 | DFO开放数据集 | CSV + ETL |
| 安大略详细分布 | ontariofishes.ca | 授权合作 |
| BC省分布 | BC Species & Ecosystems Explorer | 政府API |
| 法规数据 | DFO Sport Fishing PDF | PDF解析+人工校验 |
| 地理边界 | Statistics Canada Boundary Files | GeoJSON |
| 3D模型 | Smithsonian 3D + Sketchfab + 外包 | CDN托管 |

---

*文档版本: v1.1 | 生成: 太子 + 中书省协作 | 2026-03-16*
