.PHONY: dev-api dev-web

dev-api:
	cd apps/api && uvicorn main:app --reload --port 8000

dev-web:
	cd apps/web && npm install && npm run dev
