# Tete Cake's — TypeScript + Python

Site da Tete Cake's recriado com **FastAPI (Python)** no backend e **React + TypeScript + Vite** no frontend.

## Estrutura

```
tetecakes/
├── backend/
│   ├── app.py              # FastAPI: /api/site, /api/products, /api/gallery
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.tsx         # Página principal
│   │   ├── api.ts          # Chamadas à API
│   │   ├── types.ts        # Tipos TypeScript
│   │   ├── index.css       # Estilos
│   │   └── main.tsx        # Entry point
│   ├── public/imagens/     # Fotos do site
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
└── imagens/                # Fotos originais
```

## Como rodar

### 1. Backend (Python)

```bash
cd backend
python -m venv venv
# Windows:
.\venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt
uvicorn app:app --reload
```

O backend roda em `http://127.0.0.1:8000`.

### 2. Frontend (TypeScript / React)

```bash
cd frontend
npm install
npm run dev
```

O frontend roda em `http://localhost:5173`.

### Build para produção

```bash
cd frontend
npm run build
```

O FastAPI em `backend/app.py` já está configurado para servir a pasta `frontend/dist` quando ela existir.
