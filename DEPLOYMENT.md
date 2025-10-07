# Deployment Instructions for FinPlanFree

## Production URL
The application will be available at: `https://csjonse/finPlan`

## Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Server with HTTPS configured for domain `csjonse`

## Files to Deploy

The following files and directories need to be deployed to your server:

```
finplanappii/
├── build/                  # React production build (created after build)
├── server/                 # Backend server files
├── prisma/                 # Database schema and migrations
├── node_modules/           # Dependencies (install on server)
├── package.json
├── package-lock.json
├── .env.production        # Production environment variables
└── prisma/
    └── dev.db            # SQLite database file
```

## Deployment Steps

### 1. Prepare for Deployment

On your local machine:
```bash
# Build the production version
npm run build:production

# Or if on Windows:
set REACT_APP_BASE_PATH=/finPlan&& set REACT_APP_API_URL=/finPlan/api&& npm run build
```

### 2. Transfer Files to Server

Transfer the entire project directory to your server, including:
- The `build/` directory (created in step 1)
- All server files
- package.json and package-lock.json
- .env.production file
- Prisma directory with database

### 3. Server Setup

On your production server:

```bash
# Navigate to the application directory
cd /path/to/finplanappii

# Install production dependencies
npm ci --production

# Generate Prisma client
npx prisma generate

# Run database migrations (if needed)
npx prisma migrate deploy

# Set proper permissions for the database file
chmod 644 prisma/dev.db
```

### 4. Environment Configuration

Ensure the `.env.production` file is properly configured:

```env
# Production environment variables
REACT_APP_API_URL=/finPlan/api
REACT_APP_BASE_PATH=/finPlan
PUBLIC_URL=/finPlan

# Server configuration
NODE_ENV=production
PORT=3001

# Database
DATABASE_URL="file:dev.db"

# JWT Secret (CHANGE THIS IN PRODUCTION!)
JWT_SECRET="your-secure-production-jwt-secret-here"

# OpenAI API Key (if using AI features)
REACT_APP_OPENAI_API_KEY=your_production_key_here
```

**IMPORTANT**: Generate a new JWT_SECRET for production:
```bash
# Generate a secure secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 5. Running the Application

#### Option A: Direct Node.js
```bash
# Start the production server
npm run start:production

# Or directly:
NODE_ENV=production node server/server-production.js
```

#### Option B: Using PM2 (Recommended)
```bash
# Install PM2 globally if not installed
npm install -g pm2

# Start the application with PM2
pm2 start server/server-production.js --name "finplan-app" --env production

# Save PM2 configuration
pm2 save

# Setup PM2 to start on system boot
pm2 startup
```

#### Option C: Using systemd Service
Create `/etc/systemd/system/finplan.service`:

```ini
[Unit]
Description=FinPlan Application
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/path/to/finplanappii
ExecStart=/usr/bin/node server/server-production.js
Restart=on-failure
Environment=NODE_ENV=production

[Install]
WantedBy=multi-user.target
```

Then enable and start:
```bash
sudo systemctl enable finplan
sudo systemctl start finplan
```

### 6. Web Server Configuration

If using Nginx as a reverse proxy:

```nginx
server {
    listen 443 ssl;
    server_name csjonse;

    ssl_certificate /path/to/ssl/cert.pem;
    ssl_certificate_key /path/to/ssl/key.pem;

    # Serve the React app and API under /finPlan
    location /finPlan {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

If using Apache:
```apache
<VirtualHost *:443>
    ServerName csjonse

    SSLEngine on
    SSLCertificateFile /path/to/ssl/cert.pem
    SSLCertificateKeyFile /path/to/ssl/key.pem

    ProxyPreserveHost On
    ProxyPass /finPlan http://localhost:3001/finPlan
    ProxyPassReverse /finPlan http://localhost:3001/finPlan
</VirtualHost>
```

### 7. Verify Deployment

After deployment, verify:

1. **Application Health Check**:
   ```bash
   curl https://csjonse/finPlan/api/health
   ```

2. **Access the Application**:
   - Open browser to: `https://csjonse/finPlan`
   - You should see the FinPlan login page

3. **Check Logs**:
   ```bash
   # If using PM2
   pm2 logs finplan-app

   # If using systemd
   sudo journalctl -u finplan -f
   ```

## Troubleshooting

### Port Already in Use
If port 3001 is already in use, change it in `.env.production`:
```env
PORT=3002
```

### Database Connection Issues
Ensure the database file has proper permissions:
```bash
chmod 644 prisma/dev.db
chown www-data:www-data prisma/dev.db
```

### Static Files Not Loading
Verify the build was created with the correct PUBLIC_URL:
```bash
# Check index.html in build folder
grep "/finPlan" build/index.html
```

### CORS Issues
If experiencing CORS errors, update `server/server-production.js` to include your exact domain in the CORS configuration.

## Maintenance

### Updating the Application
```bash
# Pull latest changes
git pull

# Rebuild
npm run build:production

# Restart server
pm2 restart finplan-app
# or
sudo systemctl restart finplan
```

### Database Backup
```bash
# Create backup
cp prisma/dev.db prisma/dev.db.backup-$(date +%Y%m%d)
```

### Monitoring
Monitor application health and performance:
```bash
# PM2 monitoring
pm2 monit

# View logs
pm2 logs finplan-app --lines 100
```

## Security Considerations

1. **Use HTTPS**: Always serve the application over HTTPS
2. **Secure JWT Secret**: Use a strong, unique JWT secret in production
3. **Database Security**: Protect the SQLite database file with proper permissions
4. **API Key Security**: Never commit API keys to version control
5. **Rate Limiting**: Consider implementing rate limiting for API endpoints
6. **Regular Updates**: Keep dependencies updated for security patches

## Support

For issues or questions, check:
- Application logs
- Browser console for client-side errors
- Network tab in browser developer tools for API issues