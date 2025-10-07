# FinPlan II - SiteGround Deployment Guide

## Overview

This guide covers deploying FinPlan II to SiteGround hosting with the hybrid approach (static mode + optional cloud sync).

## Pre-Deployment Checklist

### 1. Build the Application

```bash
# For SiteGround deployment
npm run build:siteground

# This creates an optimized build in the 'build' folder with:
# - Base path set to /finplan/
# - Static mode enabled
# - Source maps disabled for smaller files
```

### 2. Verify Build Contents

The `build` folder should contain:

```
build/
├── static/
│   ├── css/
│   │   └── main.[hash].css
│   └── js/
│       ├── main.[hash].js
│       ├── [chunk].[hash].chunk.js
│       └── *.LICENSE.txt files
├── .htaccess          # React Router configuration
├── index.html         # Main app entry point
├── manifest.json      # PWA manifest
├── favicon.ico
├── logo192.png
├── logo512.png
├── robots.txt
└── asset-manifest.json
```

## SiteGround Deployment Steps

### Step 1: Access SiteGround File Manager

1. Log into SiteGround Site Tools
2. Navigate to Site → File Manager
3. Go to your `public_html` directory

### Step 2: Create Project Directory

1. In `public_html`, create a new folder named `finplan`
2. Set folder permissions to 755

### Step 3: Upload Files

1. Upload ALL contents from your local `build` folder to `/finplan/`
2. Ensure the `.htaccess` file is included (may be hidden)
3. Verify the folder structure matches:

   ```
   /finplan/
   ├── static/
   ├── .htaccess
   ├── index.html
   └── other files...
   ```

### Step 4: Update Projects Gallery

The `coding_projects_gallery.html` has been updated to include FinPlan II:

- Link points to `/finplan/`
- Updated description and tech stack
- Proper project card styling

### Step 5: Verify Upload

Before testing, verify these files are in `/finplan/`:

- ✅ `index.html` (should reference `/finplan/static/` paths)
- ✅ `.htaccess` (for React Router)
- ✅ `static/css/main.[hash].css`
- ✅ `static/js/main.[hash].js`
- ✅ `manifest.json`, `favicon.ico`, etc.

### Step 6: Test the Deployment

Visit: `https://your-domain.com/finplan/`

## Features in Static Mode

### ✅ What Works

- Complete UI functionality
- User registration/login (browser-based)
- Financial data management
- Goal tracking and progress
- AI chat (with OpenAI API key)
- PDF export
- Data backup/restore
- Document upload simulation

### ⚠️ Limitations

- Data stored in browser localStorage only
- No cross-device synchronization
- Data lost if browser cache is cleared
- File uploads are simulated (no actual server storage)

## Data Management

### Backup & Restore

Users can:

1. **Export Data**: Download JSON backup file
2. **Import Data**: Upload backup file to restore data
3. **Pre-Import Backup**: Automatic backup before importing

### Data Persistence

- All data stored in browser localStorage
- Versioned data structure for future migrations
- Automatic data validation and error handling

## Troubleshooting

### Blank Page Issues

1. Check browser console for errors
2. Verify all files uploaded correctly
3. Ensure `.htaccess` file is present
4. Clear browser cache (Ctrl+Shift+R)

### 404 Errors for Static Files

1. Check folder structure in `/finplan/static/`
2. Verify file permissions (644 for files, 755 for folders)
3. Check that static files aren't blocked by hosting

### App Not Loading

1. App automatically switches to static mode on SiteGround
2. Look for console message: "Backend not available, switching to static mode"
3. This is expected behavior

### Data Issues

1. Use backup/restore feature to transfer data
2. Check browser localStorage in DevTools
3. Clear localStorage if corrupted: `localStorage.clear()`

## Performance Optimization

### Caching

- Static assets cached for 1 month
- Gzip compression enabled
- Source maps disabled in production

### Security

- XSS protection headers
- Content type validation
- Frame options set to DENY

## Future Enhancements

### Cloud Sync (Optional)

To add real backend functionality:

1. Integrate with Firebase/Supabase
2. Add sync status indicators
3. Implement conflict resolution
4. Maintain offline-first approach

### Alternative Hosting

For full backend support:

1. Vercel/Netlify (serverless functions)
2. Heroku/Railway (full Node.js)
3. AWS/DigitalOcean (VPS)

## Support

### File Structure Issues

Ensure this exact structure in `/finplan/`:

```
/finplan/
├── static/
│   ├── css/main.[hash].css
│   ├── js/main.[hash].js
│   └── media/
├── .htaccess
├── index.html
├── manifest.json
├── favicon.ico
└── robots.txt
```

### Environment Variables

Production build uses:

- `REACT_APP_BASE_PATH=/finplan`
- `REACT_APP_API_URL=/finplan/api`
- `GENERATE_SOURCEMAP=false`

### Browser Compatibility

- Modern browsers (Chrome 90+, Firefox 88+, Safari 14+)
- Mobile responsive design
- Progressive Web App features

## Maintenance

### Updates

1. Make changes to source code
2. Run `npm run build:siteground`
3. Upload new build files to `/finplan/`
4. Clear browser cache for testing

### Monitoring

- Check browser console for errors
- Monitor localStorage usage
- Test backup/restore functionality

---

**Note**: This deployment provides a fully functional financial planning app without requiring server infrastructure, making it perfect for SiteGround's shared hosting environment.
