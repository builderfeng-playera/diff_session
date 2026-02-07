# Vercel Deployment Debugging Guide

## Current Configuration

- **Root Directory**: `apps/web` (set in Vercel Dashboard)
- **Framework**: Next.js (auto-detected)
- **Install Command**: `cd ../.. && pnpm install --no-frozen-lockfile` (installs from repo root)
- **Build Command**: `pnpm build` (runs from apps/web)
- **Output Directory**: `.next` (relative to apps/web)

## Troubleshooting 404 Error

### Step 1: Check Build Logs

1. Go to Vercel Dashboard → Your Project → Deployments
2. Click on the latest deployment
3. Check the **Build Logs** tab

**Look for:**
- ✅ "Build Completed" message
- ✅ Next.js compilation messages showing pages being built
- ❌ Any errors about missing files or build failures

### Step 2: Verify Build Output

In the build logs, you should see:
```
✓ Compiled successfully
✓ Generating static pages
✓ Finalizing page optimization
```

If you see errors, note them down.

### Step 3: Check Deployment Status

- **Ready**: Deployment succeeded
- **Error**: Build failed - check logs
- **Building**: Still in progress

### Step 4: Common Issues & Fixes

#### Issue: "No Next.js version detected"
**Fix**: Ensure Root Directory is set to `apps/web` in Vercel Dashboard

#### Issue: "Cannot find module"
**Fix**: Install command should install from repo root for pnpm workspace

#### Issue: Build succeeds but 404 error
**Possible causes:**
1. Output directory mismatch
2. Next.js pages not being found
3. Routing configuration issue

**Check:**
- Verify `apps/web/src/app/page.tsx` exists and exports default component
- Check `apps/web/src/app/layout.tsx` exists
- Ensure `.next` directory is being created during build

### Step 5: Manual Verification

If build logs show success but you still get 404:

1. **Check Functions Tab** in Vercel deployment
   - Should show Next.js serverless functions
   - Should list routes like `/`, `/new`, `/demo`

2. **Check Build Output**
   - Look for `.next` directory in build artifacts
   - Verify `apps/web/.next/server/app/page.js` exists

3. **Test Routes**
   - Try: `https://diffsession.vercel.app/new`
   - Try: `https://diffsession.vercel.app/demo`
   - If these work but `/` doesn't, it's a routing issue

### Step 6: Redeploy

After making changes:
1. Push to GitHub
2. Vercel will auto-deploy
3. Wait for build to complete
4. Check new deployment

## Alternative: Deploy from Repo Root

If `apps/web` root directory doesn't work, try:

1. **Change Root Directory** in Vercel to `.` (repo root)
2. **Update vercel.json** at repo root:
```json
{
  "buildCommand": "cd apps/web && pnpm install --no-frozen-lockfile && pnpm build",
  "outputDirectory": "apps/web/.next",
  "framework": "nextjs",
  "installCommand": "pnpm install --no-frozen-lockfile"
}
```

## Get Help

If still having issues:
1. Share the full build logs from Vercel
2. Share any error messages
3. Check Vercel status page: https://www.vercel-status.com/
