# Setting Up Supabase for Local Testing

## Prerequisites

1. **Install Supabase CLI** (if not already installed):
   ```bash
   brew install supabase/tap/supabase
   ```

2. **Ensure Docker is running**:
   - Supabase local requires Docker Desktop
   - Check: `docker ps` should work without errors

## Setup Steps

### 1. Start Supabase Local Instance

```bash
cd /Users/shipeifeng/Diff_product/diff-cursor-project
supabase start
```

This will:
- Start Docker containers for PostgreSQL, PostgREST, Auth, Storage, etc.
- Create a local Supabase project
- Output connection details including the service role key

### 2. Apply Database Migrations

```bash
supabase db push
```

This applies the schema from `supabase/migrations/20250207000001_initial_schema.sql`

### 3. Get Service Role Key

After running `supabase start`, you'll see output like:

```
API URL: http://localhost:54321
anon key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
service_role key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

Copy the `service_role key` value.

### 4. Update Backend .env File

Edit `apps/api/.env` and replace:

```env
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
```

With the actual service role key from step 3.

### 5. Create Test User (Optional)

For testing, you may want to create a test user. You can do this via:
- Supabase Studio: http://localhost:54323
- Or via SQL in the migrations

The current code uses a test user ID: `00000000-0000-0000-0000-000000000001`

### 6. Restart API Server

The API server should auto-reload, but if needed:
- The dev server will automatically restart when `.env` changes are detected
- Or manually restart: `cd apps/api && uvicorn main:app --reload --port 8000`

## Testing via Frontend UI

Once Supabase is configured:

1. **Open the frontend**: http://localhost:3000/new

2. **Step 1: Define Target**
   - Enter a title: "SFI Complex Systems Summer School"
   - Choose "Paste Text" option
   - Paste or type target description
   - Click "Next"

3. **Step 2: Review Competencies**
   - The system will automatically parse the target
   - Wait for parsing to complete (may take 10-30 seconds)
   - Review the extracted competencies

## Troubleshooting

### Supabase won't start
- Ensure Docker Desktop is running
- Check: `docker ps` should show running containers
- Try: `supabase stop` then `supabase start`

### API returns 500 errors
- Check that `.env` has the correct `SUPABASE_SERVICE_ROLE_KEY`
- Verify Supabase is running: `supabase status`
- Check API logs for detailed error messages

### Database connection errors
- Verify migrations are applied: `supabase db push`
- Check database is accessible: `supabase db reset` (WARNING: deletes all data)

## Useful Commands

```bash
# Check Supabase status
supabase status

# View logs
supabase logs

# Stop Supabase
supabase stop

# Reset database (WARNING: deletes all data)
supabase db reset

# Access Supabase Studio (web UI)
# Open: http://localhost:54323
```
