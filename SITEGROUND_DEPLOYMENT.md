# SiteGround Deployment Instructions

## Important: Static Hosting Limitations
SiteGround is a shared hosting provider that **does not support Node.js backend servers**. The app has been modified to work in "static mode" using localStorage for data persistence.

## What Works in Static Mode
- ✅ User registration and login (data stored in browser)
- ✅ Basic financial data management
- ✅ Goal tracking
- ✅ All UI features
- ❌ No real database (uses browser localStorage)
- ❌ No file uploads to server
- ❌ Data is per-browser (not synced across devices)

## Files to Upload to SiteGround

Upload the entire contents of the `build` folder to your `/finplan` directory on SiteGround:

```
/finplan/
├── static/           # CSS and JS files
│   ├── css/
│   ├── js/
│   └── media/
├── .htaccess        # IMPORTANT: For routing
├── index.html
├── manifest.json
├── favicon.ico
└── robots.txt
```

## Step-by-Step Deployment

### 1. Access SiteGround File Manager
- Log in to SiteGround Site Tools
- Go to Site > File Manager
- Navigate to your public_html directory

### 2. Create the /finplan Directory
- In public_html, create a new folder called `finplan`

### 3. Upload Build Files
- Upload all contents from your local `build` folder to `/finplan/`
- Make sure to include the `.htaccess` file (may be hidden on your computer)

### 4. Verify .htaccess File
The `.htaccess` file in `/finplan/` should contain:

```apache
Options -MultiViews
RewriteEngine On

# Handle React Router routes - redirect all requests to index.html
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME} !-l
RewriteRule . /finplan/index.html [L]

# Ensure proper MIME types
AddType application/javascript .js
AddType text/css .css
AddType application/json .json

# Enable CORS for fonts
<FilesMatch "\.(ttf|otf|eot|woff|woff2)$">
    Header set Access-Control-Allow-Origin "*"
</FilesMatch>
```

### 5. Set Permissions
- Right-click on the finplan folder in File Manager
- Select "Change Permissions"
- Set to 755 (rwxr-xr-x)

### 6. Test the Application
Visit: `https://your-domain.com/finplan/`

## Default Login Credentials (Static Mode)
When first accessing the app, you can:
1. Register a new account (stored in browser)
2. Use demo account:
   - Email: demo@example.com
   - Password: demo123

## Troubleshooting

### Blank Page Issues
If you see a blank page:

1. **Check Console Errors**
   - Open browser Developer Tools (F12)
   - Check Console tab for errors
   - Common issue: 404 errors for static files

2. **Verify File Paths**
   - Ensure all files are in `/finPlan/` directory
   - Check that static folder structure is preserved

3. **Clear Browser Cache**
   - Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

4. **Check .htaccess**
   - Ensure .htaccess file is present and has correct content
   - Some FTP clients hide files starting with "."

### 404 Errors for Static Files
If you see 404 errors for JS/CSS files:

1. Check that the `static` folder is inside `/finplan/`
2. Verify the folder structure matches:
   ```
   /finplan/static/js/main.[hash].js
   /finplan/static/css/main.[hash].css
   ```

3. Check file permissions (should be 644 or 755)

### Application Not Loading
If the app loads but shows errors:

1. The app will automatically switch to "static mode"
2. You'll see a console message: "Backend not available, switching to static mode"
3. This is expected behavior on SiteGround

## Data Persistence Warning
⚠️ **Important**: In static mode, all data is stored in the browser's localStorage:
- Data is not synced between devices
- Clearing browser data will delete all app data
- Different browsers on the same computer will have separate data
- Incognito/Private mode will not persist data

## Future Enhancements
To add real backend functionality, you would need:
1. A VPS or cloud hosting (AWS, Heroku, DigitalOcean)
2. Or use a Backend-as-a-Service (Firebase, Supabase)
3. Or upgrade to SiteGround Cloud Hosting (supports Node.js)

## Alternative: Use Netlify or Vercel
For better static hosting with serverless functions:
1. Deploy to Netlify (free tier available)
2. Deploy to Vercel (free tier available)
3. Both support serverless API functions

## Support Files
- `DEPLOYMENT.md` - Full deployment guide for servers with Node.js
- `README.md` - Application documentation
- `.env.example` - Environment variable template

## Need Help?
If you continue to see errors:
1. Check browser console for specific error messages
2. Verify all files were uploaded correctly
3. Ensure your SiteGround account supports the required features
4. Contact SiteGround support for hosting-specific issues