# Troubleshooting Guide

## API Server Connection Issues

### Symptom: "Cannot connect to API server" error in frontend

### Root Causes & Solutions

#### 1. API Server Not Running
**Check:**
```bash
curl http://localhost:8000/health
```

**Solution:**
- Start the API server: `cd apps/api && uvicorn main:app --reload --port 8000`
- Or use the dev script: `pnpm dev` (runs both frontend and backend)

#### 2. Supabase Not Configured (Most Common)
**Symptom:** API returns 500 error, frontend shows connection error

**Check:**
```bash
# Check if Supabase is running
supabase status

# Check .env file has service role key
cat apps/api/.env | grep SUPABASE_SERVICE_ROLE_KEY
```

**Solution:**
1. Start Docker Desktop
2. Run: `./setup_supabase.sh`
3. Copy the `service_role key` from output
4. Update `apps/api/.env`:
   ```env
   SUPABASE_SERVICE_ROLE_KEY=<paste-actual-key-here>
   ```
5. Restart API server (auto-reloads on .env change)

#### 3. CORS Issues
**Symptom:** Browser console shows CORS errors

**Check:**
- Verify `apps/api/app/config.py` has:
  ```python
  cors_origins: list[str] = ["http://localhost:3000"]
  ```

**Solution:**
- CORS is already configured correctly
- If still having issues, check browser console for specific CORS error

#### 4. Port Conflicts
**Symptom:** "Address already in use" error

**Solution:**
```bash
# Kill processes on ports 3000 and 8000
lsof -ti:3000,8000 | xargs kill -9

# Then restart
pnpm dev
```

### Debugging Steps

1. **Check API Server Status:**
   ```bash
   curl http://localhost:8000/health
   # Should return: {"status":"ok","service":"diff-api"}
   ```

2. **Test API Endpoint Directly:**
   ```bash
   curl -X POST http://localhost:8000/api/v1/targets/ \
     -H "Content-Type: application/json" \
     -d '{"title":"Test","source_text":"Test"}'
   ```

3. **Check Browser Console:**
   - Open DevTools (F12)
   - Go to Network tab
   - Try submitting the form
   - Check the failed request for details

4. **Check API Logs:**
   - Look at the terminal where `pnpm dev` is running
   - Check for Python tracebacks or error messages

### Common Error Messages

| Error Message | Cause | Solution |
|--------------|-------|----------|
| "Cannot connect to API server" | Network error or server not running | Start API server |
| "Server error: Supabase not configured" | Supabase service role key missing | Run `./setup_supabase.sh` and update `.env` |
| "Failed to fetch" | Browser blocked request | Check CORS, check browser console |
| "500 Internal Server Error" | Database/Supabase issue | Configure Supabase (see above) |

### Quick Fix Checklist

- [ ] Docker Desktop is running
- [ ] Supabase is started (`supabase status` shows running)
- [ ] `apps/api/.env` has valid `SUPABASE_SERVICE_ROLE_KEY`
- [ ] API server is running (`curl http://localhost:8000/health` works)
- [ ] Frontend is running (`curl http://localhost:3000` works)
- [ ] No port conflicts (check `lsof -ti:3000,8000`)
