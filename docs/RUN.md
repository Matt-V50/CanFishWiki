# 本地运行

## 1) 启动 API
```bash
cd /app/data/projects/CanFishWiki/apps/api
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

## 2) 启动 Web
```bash
cd /app/data/projects/CanFishWiki/apps/web
npm install
npm run dev
```

打开 http://localhost:3000
