#!/bin/bash

# FinPlan II - SiteGround Deployment Script
# This script builds the app for SiteGround deployment

echo "🚀 Starting FinPlan II deployment build for SiteGround..."

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Clean previous build
if [ -d "build" ]; then
    echo "🧹 Cleaning previous build..."
    rm -rf build
fi

# Build for SiteGround
echo "🔨 Building application for SiteGround..."
npm run build:siteground

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Build completed successfully!"
    echo "✅ Project built for hosting at /finplan/"
    echo ""
    echo "📁 Build contents:"
    ls -la build/
    echo ""
    echo "📁 Static assets:"
    ls -la build/static/
    echo ""
    echo "📋 Next steps:"
    echo "1. Upload all contents of the 'build' folder to your SiteGround /finplan/ directory"
    echo "2. Ensure the .htaccess file is included (may be hidden)"
    echo "3. Set folder permissions to 755"
    echo "4. Visit https://your-domain.com/finplan/ to test"
    echo ""
    echo "📖 See DEPLOYMENT_GUIDE.md for detailed instructions"
else
    echo "❌ Build failed! Check the error messages above."
    exit 1
fi