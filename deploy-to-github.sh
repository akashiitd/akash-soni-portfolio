#!/bin/bash

# GitHub Pages Deployment Script for Akash Soni Portfolio
echo "🚀 Deploying Akash Soni Portfolio to GitHub Pages"
echo "================================================"

# Check if we're in the right directory
if [ ! -f "index.html" ]; then
    echo "❌ Error: index.html not found. Please run this script from your project directory."
    exit 1
fi

# Check if git remote exists
if ! git remote get-url origin &>/dev/null; then
    echo ""
    echo "📋 Manual GitHub Setup Required:"
    echo "================================"
    echo "1. Go to https://github.com and create a new repository named 'akash-soni-portfolio'"
    echo "2. Make it public (important for GitHub Pages)"
    echo "3. Copy the repository URL (it should look like: https://github.com/yourusername/akash-soni-portfolio.git)"
    echo "4. Run these commands in your terminal:"
    echo ""
    echo "   git remote add origin https://github.com/YOUR_USERNAME/akash-soni-portfolio.git"
    echo "   git branch -M main"
    echo "   git push -u origin main"
    echo ""
    echo "5. After pushing, enable GitHub Pages:"
    echo "   - Go to your repository on GitHub"
    echo "   - Click Settings tab"
    echo "   - Click Pages in the left sidebar"
    echo "   - Under 'Build and deployment', select 'Deploy from a branch'"
    echo "   - Select 'main' branch and '/ (root)' folder"
    echo "   - Click Save"
    echo ""
    echo "6. Your site will be available at: https://yourusername.github.io/akash-soni-portfolio"
    echo ""
    echo "⚠️  Once you've done the above steps, your site will be live!"
    exit 0
fi

# If remote exists, push current changes
echo "📤 Pushing latest changes to GitHub..."
git push origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Successfully pushed to GitHub!"
    echo ""
    echo "🌐 To enable GitHub Pages:"
    echo "1. Go to your repository on GitHub"
    echo "2. Click Settings tab"
    echo "3. Click Pages in the left sidebar"
    echo "4. Under 'Build and deployment', select 'Deploy from a branch'"
    echo "5. Select 'main' branch and '/ (root)' folder"
    echo "6. Click Save"
    echo ""
    echo "🎉 Your site will be live in a few minutes!"
else
    echo ""
    echo "❌ Failed to push to GitHub. Please check your credentials and try again."
    exit 1
fi