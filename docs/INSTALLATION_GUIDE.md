# CareSphere HMS — Installation Guide

## 1. Prerequisites
- **Node.js**: v18.18+ (Node 20+ LTS recommended)
- **Python**: v3.11 or v3.12
- **PostgreSQL**: v15 or v16
- **Redis**: v7.0+
- **Package Managers**: `pnpm` or `npm` (Frontend), `pip` / `poetry` (Backend)

## 2. Quick Setup

```bash
# 1. Clone repository
git clone https://github.com/caresphere/caresphere-hms.git
cd caresphere-hms

# 2. Frontend setup
npm install
npm run build
npm run dev

# 3. Backend setup (Django)
cd backend
python -m venv venv
source venv/bin/activate  # Or on Windows: .\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver 0.0.0.0:8000
```
