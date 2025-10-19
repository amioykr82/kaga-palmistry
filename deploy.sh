#!/bin/bash

# Kaga Palmistry - Deployment Script
# This script helps deploy your app to Vercel

echo "🔮 Kaga Palmistry - Deployment Script"
echo "======================================"
echo ""

# Check if git is initialized
if [ ! -d .git ]; then
    echo "📦 Initializing Git repository..."
    git init
    git add .
    git commit -m "Initial commit - Kaga Palmistry"
    echo "✅ Git repository initialized"
else
    echo "✅ Git repository already initialized"
fi

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo ""
    echo "❌ Vercel CLI not found"
    echo "📥 Installing Vercel CLI..."
    npm install -g vercel
    echo "✅ Vercel CLI installed"
fi

echo ""
echo "🚀 Deploying to Vercel..."
echo ""
echo "⚠️  IMPORTANT: Make sure you have:"
echo "   1. Created a Vercel account at https://vercel.com"
echo "   2. Your Gemini API key ready"
echo ""
read -p "Press Enter to continue with deployment..."

# Deploy to Vercel
vercel

echo ""
echo "✅ Deployment initiated!"
echo ""
echo "📝 Next steps:"
echo "   1. Add your GEMINI_API_KEY in Vercel dashboard"
echo "   2. Go to Settings → Environment Variables"
echo "   3. Add: GEMINI_API_KEY = your_api_key"
echo "   4. Redeploy from Vercel dashboard"
echo ""
echo "🎉 Your app will be live soon!"
