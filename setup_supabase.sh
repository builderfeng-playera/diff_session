#!/bin/bash
# Setup script for Supabase local development

set -e

echo "🚀 Setting up Supabase for DIFF project..."
echo ""

# Check if Supabase CLI is installed
if ! command -v supabase &> /dev/null; then
    echo "❌ Supabase CLI not found!"
    echo "   Install it with: brew install supabase/tap/supabase"
    exit 1
fi

# Check if Docker is running
if ! docker ps &> /dev/null; then
    echo "❌ Docker is not running!"
    echo "   Please start Docker Desktop and try again."
    exit 1
fi

echo "✅ Supabase CLI found"
echo "✅ Docker is running"
echo ""

# Navigate to project root
cd "$(dirname "$0")"

# Start Supabase
echo "📦 Starting Supabase local instance..."
supabase start

echo ""
echo "📋 Getting connection details..."
supabase status

echo ""
echo "🔑 Copy the 'service_role key' from above and update apps/api/.env"
echo ""
echo "📝 Next steps:"
echo "   1. Copy the service_role key from the output above"
echo "   2. Edit apps/api/.env and replace SUPABASE_SERVICE_ROLE_KEY"
echo "   3. The API server should auto-reload"
echo "   4. Test at http://localhost:3000/new"
echo ""
echo "💡 To view Supabase Studio: http://localhost:54323"
