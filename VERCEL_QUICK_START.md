# Quick Start: Deploy to Vercel

## Option 1: Deploy via Vercel Dashboard (Easiest)

1. **Push to GitHub** (if not already):
   ```bash
   git add .
   git commit -m "Prepare for Vercel deployment"
   git push origin main
   ```

2. **Go to Vercel**: https://vercel.com/new

3. **Import your GitHub repository**

4. **Configure Project**:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `apps/web` ⚠️ Important!
   - **Build Command**: `cd ../.. && pnpm install && pnpm --filter web build`
   - **Output Directory**: `.next` (default)
   - **Install Command**: `cd ../.. && pnpm install`

5. **Add Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anon key
   - `NEXT_PUBLIC_API_URL` - Your backend API URL (deploy backend first or use placeholder)

6. **Click Deploy**

## Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Navigate to web app
cd apps/web

# Deploy
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? [Your account]
# - Link to existing project? No
# - What's your project's name? diff-web
# - In which directory is your code located? ./
```

**Important**: When prompted for root directory, Vercel CLI will detect `apps/web` automatically.

## Environment Variables Needed

Add these in Vercel Dashboard → Project Settings → Environment Variables:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
NEXT_PUBLIC_API_URL=https://your-backend.railway.app
```

## Backend Deployment

The FastAPI backend needs to be deployed separately. Quick options:

### Railway (Easiest)
1. Go to https://railway.app
2. New Project → Deploy from GitHub
3. Select repo → Add Python Service
4. Set Root Directory: `apps/api`
5. Set Start Command: `cd apps/api && uvicorn main:app --host 0.0.0.0 --port $PORT`
6. Add environment variables (see DEPLOYMENT.md)
7. Copy the Railway URL and update `NEXT_PUBLIC_API_URL` in Vercel

## Troubleshooting

**Build fails?**
- Check Vercel build logs
- Ensure `pnpm-workspace.yaml` exists in root
- Verify root directory is set to `apps/web`

**API connection fails?**
- Check `NEXT_PUBLIC_API_URL` is correct
- Verify backend is deployed and running
- Test backend: `curl https://your-api.com/health`
