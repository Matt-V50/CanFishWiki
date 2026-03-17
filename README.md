# CanFishWiki

面向加拿大休闲钓鱼者的鱼类习性 Wiki 平台（3D 图鉴 + 交互地图 + 习性模拟）。

## 项目结构

- `apps/web`：前端（Next.js）
- `apps/api`：后端（FastAPI）
- `packages/shared`：共享类型与 schema
- `docs`：产品与技术文档
- `scripts`：运维/数据脚本

## 快速开始

```bash
# Web
cd apps/web
npm install
npm run dev

# API
cd ../api
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
