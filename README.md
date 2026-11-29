# 🌍 世界模拟器 · World Simulator

> **从一部小说的文字出发，自动推演山河地貌、补全未知疆域，构建可自由漫游的 3D 星球与动态人物关系网。**

[![状态](https://img.shields.io/badge/状态-开发中%20%2F%20半成品%20(WIP)-ff6b9d?style=flat-square)](#当前进度半成品说明)
[![在线预览](https://img.shields.io/badge/在线预览-www.aplbot.com%2Fworld%2F-6d5dfc?style=flat-square)](https://www.aplbot.com/world/)
[![技术栈](https://img.shields.io/badge/Tech-React%2019%20%2B%20TypeScript%20%2B%20Three.js%20%2B%20Vite-22b8cf?style=flat-square)](#技术栈与核心实现逻辑)
[![开源协议](https://img.shields.io/badge/License-MIT-10b981?style=flat-square)](./LICENSE)

---

## ✨ 项目愿景与核心目标

读一部宏大的小说时，读者常常在脑海里拼凑世界地图与人物谱系。**世界模拟器（World Simulator）** 的终极目标是把这件事自动化、可视化、立体化：

1. **📖 上传小说，自动梳理地理线索**
   导入小说文本后，自动提取书中提及的山川、河流、海域、城邦、村镇、关隘与相对方位描述，理清整个故事的空间骨架。
2. **🗺️ 智能地形补全 & 3D 星球生成**
   结合地理逻辑自动补全原著中未详写的空白地带，生成一颗完整的 **交互式 3D 星球**——支持在三维视角下自由旋转、缩放，近距离浏览山河地貌、道路脉络与村镇聚落。
3. **🕸️ 全角色提取 & 动态人物社交关系网**
   自动识别小说中的所有主角、重要配角与阵营势力，提炼师徒、血缘、盟友、敌对、情感等关系，构建 **动态链接的人物社交关系网**，并与星球上的地点与剧情节点联动，让“世界版图”与“人物命运”同屏呈现。

---

## 🛠️ 技术栈与核心实现逻辑

### 1. 前端与 3D 渲染技术栈
- **应用框架**：`React 19` + `TypeScript 5.8` + `Vite 6` + `lucide-react`
- **三维引擎**：`Three.js 0.187`（`WebGLRenderer`、`SphereGeometry`、`CanvasTexture`）
- **自定义着色器**：内置多套自定义 **GLSL `ShaderMaterial`**（见 `src/engine/biomeSplatMaterials.ts`、`terrainRenderer.ts`），在 GPU 端完成球面地形混合、光照与大气表现
- **8 层扫描 PBR 地貌材质库**（`public/biomes/`）：采用 **Poly Haven** 摄影测量/无人机扫描无缝材质（**CC0 1.0 Universal** 协议，`512×512` 通道打包：`RGB` = 去光照无缝反照率 Albedo，`A` = 归一化微高度图 Micro-Height）：
  - `cliff_granite`（陡峭花岗岩断崖，坡度 `> 36°` 时通过 **Triplanar 三平面投影** 强制裸露）
  - `alpine_scree`（高山寒冻碎石坡）· `glacier_snow`（冰川积雪）
  - `forest_canopy`（森林冠层）· `temperate_meadow`（温带草甸）· `alluvial_farmland`（冲积农田）
  - `arid_steppe`（干旱草原）· `desert_dunes`（沙漠沙丘）

### 2. 核心源码模块与生成逻辑

```text
上传小说文本
   │
   ├─► [1. 地理线索解析] ──► src/engine/extractor.ts + novelGeography.ts
   │                          抽取地名、地形特征、相对方位与交通拓扑
   │                                       │
   │                                       ▼
   ├─► [2. 地形补全与程序化生成] ──► src/engine/worldGenerator.ts + novelTerrain.ts + spatialEngine.ts
   │                                球面坐标映射 + FBM 多倍频分形噪声补全未知地形
   │                                + 海拔/坡度/气候场分类 + 水系/道路/聚落生成
   │                                       │
   │                                       ▼
   ├─► [3. 3D 星球与微缩聚落渲染] ──► src/components/WorldCanvas.tsx
   │                                + terrainRenderer.ts / biomeSplatMaterials.ts
   │                                + microSettlementRenderer.ts / localLandscapeAndFlora3D.ts
   │
   └─► [4. 人物社交关系图谱联动 (开发中)] ──► 抽取全部主角/配角与关系边 ──► 动态社交网络 + 星球地点绑定
```

### 3. 开发工具与运行环境
- **开发环境**：Windows 11 · `Node.js 20+` + `Vite 6` + `TypeScript 5.8` · 支持 WebGL 2.0 的现代浏览器（Chrome / Edge / Firefox）
- **开发方式**：独立个人开发 + **AI 辅助编程工作流**（架构设计、地形算法迭代与 GLSL Shader 调试）
- **在线托管**：**Cloudflare Pages** 纯静态全球边缘托管（公开版已移除私人存档与真实密钥）

---

## 🚧 当前进度（半成品说明）

> **坦诚说明**：本项目目前仍处于 **持续开发中的半成品（WIP）** 阶段。现已公开**可直接克隆、安装依赖并二次开发的完整前端 TypeScript 源码**，欢迎有兴趣的开发者接着当前进度一起探索！

- **✅ 已开源 & 可直接二次开发**
  - 完整前端工程源码（`src/` 全部 TypeScript 渲染引擎、地形/道路/聚落生成模块与 React UI 组件）
  - 脱敏后的本地后端服务源码（`server/index.mjs`，支持任意 OpenAI 兼容大模型接口与本地存档读写）
  - 8 层 CC0 无缝扫描 PBR 地貌材质库（`public/biomes/`）与自定义 GLSL Shader 混合管线
  - 线上公开预览站：[https://www.aplbot.com/world/](https://www.aplbot.com/world/)
- **🚧 正在开发中（后续目标）**
  - 长篇小说上传与更稳定的全自动地理实体抽取后端管线
  - 缺失地形的智能补全与更真实的山河道路拓扑约束
  - 主角 / 配角全量角色识别与动态人物社交关系网联动

---

## 🚀 本地启动与二次开发

```bash
# 1. 克隆仓库
git clone https://github.com/qwe1681818/world-simulator.git
cd world-simulator

# 2. 安装依赖
npm install

# 3. 启动本地开发服务器（热更新）
npm run dev

# 4. 构建生产静态产物
npm run build
```

> **在线体验**：无需配置环境，直接打开 👉 **[https://www.aplbot.com/world/](https://www.aplbot.com/world/)**  
> **项目合集**：访问主站 **[APLBot · 工具箱](https://www.aplbot.com/)** 查看更多桌面小工具与在线项目

---

## 📁 仓库目录结构

```text
.
├── index.html                 # Vite 入口页面
├── package.json               # 依赖与构建脚本 (React 19 + Three.js + Vite)
├── tsconfig.json              # TypeScript 编译配置
├── vite.config.ts             # Vite 开发与打包配置
├── public/                    # 静态资源（星球基础贴图 + 8 层 PBR 地貌材质库）
├── server/                    # 可选 Node.js 本地后端（LLM 结构化抽取代理 + 本地存档接口）
├── src/
│   ├── App.tsx                # 主应用状态与布局
│   ├── components/            # 3D 画布、地理面板、导入弹窗、属性检查器
│   ├── engine/                # 核心引擎：地形生成、Shader 材质、道路、微缩聚落、植被与地理抽取
│   └── types/                 # 世界数据结构 TypeScript 类型定义
├── README.md
└── LICENSE                    # MIT 开源协议
```

---

## 🤝 交流与参与

非常欢迎对「小说世界可视化 / 程序化 3D 星球 / AI 人物关系图谱」感兴趣的朋友一起完善这个半成品：
- 提 **Issue** 交流想法、算法建议或反馈问题
- 提 **Pull Request** 一起改进地形生成、道路算法、小说解析或人物社交关系网！

---

<p align="center">Made with ✨ by <strong>APLBot</strong></p>
