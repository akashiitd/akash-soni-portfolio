#!/bin/bash

# Deployment Script for Personal Website
# This script helps prepare and deploy the website

echo "🚀 Starting deployment process..."

# Check if required files exist
if [ ! -f "index.html" ] || [ ! -f "style.css" ] || [ ! -f "script.js" ]; then
    echo "❌ Error: Required files are missing!"
    exit 1
fi

echo "✅ All required files found"

# Optimize images (optional - requires ImageMagick)
if command -v convert &> /dev/null; then
    echo "🖼️ Optimizing images..."
    
    # Optimize hero image
    if [ -f "Photos/IMG_1806.JPG" ]; then
        convert Photos/IMG_1806.JPG -resize 400x400 -quality 85 Photos/IMG_1806_optimized.JPG
        echo "✅ Hero image optimized"
    fi
    
    # Optimize gallery image
    if [ -f "Photos/0W9A9774.JPG" ]; then
        convert Photos/0W9A9774.JPG -resize 800x600 -quality 85 Photos/0W9A9774_optimized.JPG
        echo "✅ Gallery image optimized"
    fi
else
    echo "⚠️  ImageMagick not found. Skipping image optimization."
    echo "   Install ImageMagick for automatic image optimization:"
    echo "   macOS: brew install imagemagick"
    echo "   Ubuntu: sudo apt-get install imagemagick"
fi

# Create a simple sitemap
echo "📄 Creating sitemap..."
cat > sitemap.xml << EOF
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url>
        <loc>https://yourdomain.com/</loc>
        <lastmod>$(date +%Y-%m-%d)</lastmod>
        <priority>1.0</priority>
    </url>
</urlset>
EOF

echo "✅ Sitemap created"

# Compression for production (optional)
if command -v gzip &> /dev/null; then
    echo "📦 Creating compressed versions..."
    
    gzip -c style.css > style.css.gz
    gzip -c script.js > script.js.gz
    
    echo "✅ CSS and JavaScript compressed"
else
    echo "⚠️  gzip not found. Skipping compression."
fi

echo "🎉 Deployment preparation complete!"
echo ""
echo "📋 Next steps:"
echo "1. Upload these files to your web server:"
echo "   - index.html"
echo "   - style.css"
echo "   - script.js"
echo "   - README.md"
echo "   - CV/ directory"
echo "   - Photos/ directory"
echo ""
echo "2. Configure your domain to point to the uploaded files"
echo ""
echo "3. Test your website at your domain"
echo ""
echo "🌐 Your website is ready to go live!"
