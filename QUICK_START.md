# Quick Start Guide - Testing Steps 1 & 2

## Prerequisites Checklist

- [ ] Docker Desktop is installed and running
- [ ] Supabase CLI is installed (`brew install supabase/tap/supabase`)
- [ ] Backend API is running (`pnpm dev` in project root)
- [ ] Frontend is running (should be running via `pnpm dev`)

## Setup Supabase (One-Time)

### Option 1: Use the setup script
```bash
cd /Users/shipeifeng/Diff_product/diff-cursor-project
./setup_supabase.sh
```

### Option 2: Manual setup
```bash
# 1. Start Supabase
cd /Users/shipeifeng/Diff_product/diff-cursor-project
supabase start

# 2. Copy the service_role key from the output

# 3. Update apps/api/.env
# Replace: SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
# With: SUPABASE_SERVICE_ROLE_KEY=<the-actual-key-from-step-2>

# 4. Apply migrations
supabase db push
```

## Testing Steps 1 & 2 via Frontend UI

### Step 1: Define Target

1. **Navigate to**: http://localhost:3000/new

2. **Fill in the form**:
   - **Title**: `SFI Complex Systems Summer School`
   - **Select**: "Paste Text" option
   - **Paste this text**:
     ```
     The Santa Fe Institute Complex Systems Summer School (CSSS) is a 4-week intensive residential program running from June 8 to July 4, 2025. The program brings together 50-60 participants from diverse disciplines including physics, biology, computer science, economics, and social sciences.

     Core Topics:
     - Nonlinear dynamics and chaos theory
     - Scaling theory and power laws
     - Information theory and entropy
     - Network science and graph theory
     - Agent-based modeling and simulation
     - Complex adaptive systems
     - Interdisciplinary research methods

     Participants work in small teams on collaborative research projects, applying complex systems thinking to real-world problems. The program emphasizes hands-on computational work, mathematical modeling, and scientific communication.

     Requirements:
     - Strong quantitative background
     - Programming experience (Python preferred)
     - Ability to work in interdisciplinary teams
     - Interest in complex systems research
     - Willingness to engage with diverse perspectives
     ```

3. **Click "Next"**
   - You should see a loading state
   - The target will be created and saved to the database

### Step 2: Review Competencies

1. **Automatic parsing**:
   - After Step 1 completes, you'll automatically move to Step 2
   - The system will start parsing the target context
   - You'll see: "Analyzing target context and extracting competencies..."

2. **Wait for parsing** (10-30 seconds):
   - The system calls Claude API to extract competencies
   - This may take some time depending on API response

3. **Review results**:
   - You should see:
     - A summary of the target context
     - List of competency areas (typically 6-12)
     - Each competency shows:
       - Name and description
       - Weight/importance percentage
       - Prerequisites
       - Evidence signals
     - Collaboration expectations (if extracted)
     - Evaluation criteria (if extracted)

4. **Verify**:
   - Check that competencies make sense
   - Verify they align with the input text
   - Each competency should have a clear description

## Expected Results

After successful parsing, you should see competencies like:
- **Nonlinear Dynamics** (high weight)
- **Network Science** (high weight)
- **Agent-Based Modeling** (medium weight)
- **Information Theory** (medium weight)
- **Scaling Theory** (medium weight)
- **Interdisciplinary Collaboration** (medium weight)
- etc.

## Troubleshooting

### "Failed to create target" error
- Check that Supabase is running: `supabase status`
- Verify `.env` has correct `SUPABASE_SERVICE_ROLE_KEY`
- Check API logs for detailed errors

### "Failed to parse target" error
- Check that Anthropic API key is set in `.env`
- Verify API key is valid: `sk_e5ec71d9_a491add896e4e94da35be769927505a579f8`
- Check API logs for Claude API errors

### Parsing takes too long
- Normal: 10-30 seconds for Claude API response
- If >60 seconds, check API logs for timeouts

### No competencies shown
- Check browser console for errors
- Verify API response in Network tab
- Check API logs for parsing errors

## Next Steps

Once Steps 1 & 2 are working:
- **Step 3**: Self-Assessment (to be implemented)
- **Step 4**: Set Constraints (to be implemented)
- **Step 5**: Launch Analysis (to be implemented)
