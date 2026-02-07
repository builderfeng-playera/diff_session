# Deployment Guide - Vercel

## Overview

This project consists of:
- **Frontend**: Next.js app (deploy to Vercel)
- **Backend**: FastAPI (deploy separately to Railway/Render/Fly.io)

## Frontend Deployment to Vercel

### Prerequisites

1. Vercel account (sign up at https://vercel.com)
2. GitHub repository (if not already set up)
3. Backend API deployed and accessible (see Backend Deployment section)

### Step 1: Prepare Repository

Ensure your code is committed and pushed to GitHub:

```bash
git add .
git commit -m "Prepare for Vercel deployment"
git push origin main
```

### Step 2: Deploy via Vercel Dashboard

1. **Go to Vercel Dashboard**: https://vercel.com/dashboard
2. **Click "Add New Project"**
3. **Import your GitHub repository**
4. **Configure Project Settings**:
   - **Framework Preset**: Next.js
   - **Root Directory**: `apps/web`
   - **Build Command**: `cd ../.. && pnpm install && cd apps/web && pnpm build`
   - **Output Directory**: `.next` (default)
   - **Install Command**: `cd ../.. && pnpm install`

### Step 3: Configure Environment Variables

In Vercel project settings → Environment Variables, add:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
NEXT_PUBLIC_API_URL=https://your-api-domain.com
```

**Important**: 
- Replace `NEXT_PUBLIC_API_URL` with your deployed backend URL
- Use production Supabase project (not local)

### Step 4: Deploy

Click "Deploy" and wait for the build to complete.

### Alternative: Deploy via CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
cd apps/web
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No (first time)
# - Project name? diff-web (or your choice)
# - Directory? ./
```

## Backend Deployment Options

The FastAPI backend needs to be deployed separately. Options:

### Option 1: Railway (Recommended)

1. **Sign up**: https://railway.app
2. **New Project** → **Deploy from GitHub**
3. **Select your repo** → **Add Service** → **Python**
4. **Configure**:
   - Root Directory: `apps/api`
   - Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
5. **Environment Variables**:
   ```
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ANTHROPIC_API_KEY=sk_e5ec71d9_a491add896e4e94da35be769927505a579f8
   CORS_ORIGINS=["https://your-vercel-app.vercel.app"]
   ```
6. **Get the Railway URL** and update `NEXT_PUBLIC_API_URL` in Vercel

### Option 2: Render

1. **Sign up**: https://render.com
2. **New** → **Web Service**
3. **Connect GitHub** → **Select repo**
4. **Configure**:
   - Name: `diff-api`
   - Environment: Python 3
   - Build Command: `cd apps/api && pip install -r requirements.txt` (create requirements.txt)
   - Start Command: `cd apps/api && uvicorn main:app --host 0.0.0.0 --port $PORT`
5. **Environment Variables**: Same as Railway
6. **Get Render URL** and update Vercel env vars

### Option 3: Fly.io

1. **Install Fly CLI**: `curl -L https://fly.io/install.sh | sh`
2. **Login**: `fly auth login`
3. **Create app**: `cd apps/api && fly launch`
4. **Configure** `fly.toml`:
   ```toml
   [build]
     builder = "paketobuildpacks/builder:base"
   
   [env]
     PORT = "8080"
   
   [[services]]
     internal_port = 8080
     protocol = "tcp"
   ```
5. **Deploy**: `fly deploy`
6. **Set secrets**: `fly secrets set SUPABASE_URL=...` etc.

## Supabase Production Setup

1. **Create Supabase Project**: https://supabase.com/dashboard
2. **Get credentials**:
   - Project URL
   - Anon key (for frontend)
   - Service role key (for backend)
3. **Run migrations**:
   ```bash
   supabase link --project-ref your-project-ref
   supabase db push
   ```

## Environment Variables Summary

### Frontend (Vercel)
```
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
NEXT_PUBLIC_API_URL=https://your-api.railway.app
```

### Backend (Railway/Render/Fly.io)
```
SUPABASE_URL=https://xxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...
ANTHROPIC_API_KEY=sk_e5ec71d9_a491add896e4e94da35be769927505a579f8
CORS_ORIGINS=["https://your-app.vercel.app"]
DATABASE_URL=postgresql://... (if using direct DB connection)
```

## Post-Deployment Checklist

- [ ] Frontend deployed to Vercel
- [ ] Backend deployed to Railway/Render/Fly.io
- [ ] Environment variables configured in both
- [ ] Supabase production project created
- [ ] Database migrations applied
- [ ] CORS configured correctly
- [ ] Test frontend → backend connection
- [ ] Test API endpoints
- [ ] Update domain/CNAME if using custom domain

## Troubleshooting

### Build fails on Vercel
- Check build logs in Vercel dashboard
- Ensure `pnpm-workspace.yaml` is in root
- Verify `package.json` scripts are correct

### API connection fails
- Check `NEXT_PUBLIC_API_URL` is correct
- Verify backend is running and accessible
- Check CORS settings in backend
- Test backend health endpoint: `curl https://your-api.com/health`

### Supabase connection fails
- Verify production Supabase URL and keys
- Check RLS (Row Level Security) policies
- Ensure migrations are applied
