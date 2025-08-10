# 🚀 Deploy to Hostinger Premium - Complete Guide

Since you have Hostinger Premium hosting, you can deploy your full Node.js app with video views tracking!

## 📋 What You'll Get

- ✅ **Real-time views tracking** across all users worldwide
- ✅ **Persistent storage** - views survive server restarts
- ✅ **Professional backend** with Express.js
- ✅ **Static file serving** for your HTML/CSS/JS
- ✅ **API endpoints** for views management

## 🛠️ Step 1: Prepare Your Files

Make sure you have these files ready:
- `index.html` - Login page
- `menu.html` - Main platform with video
- `server.js` - Node.js server
- `package.json` - Dependencies
- `mlogo.png`, `letgo.mp4`, `Smoke my dope fr.mp3` - Media files

## 🌐 Step 2: Access Hostinger Control Panel

1. Login to your Hostinger account
2. Go to **Hosting** → **Manage**
3. Click **Advanced** → **Node.js**

## ⚙️ Step 3: Enable Node.js

1. In the Node.js section, click **Enable**
2. Choose **Node.js version 18** (or latest LTS)
3. Set **Application URL** to your domain (e.g., `yourdomain.com`)
4. Set **Application root** to `/public_html`
5. Set **Startup file** to `server.js`

## 📁 Step 4: Upload Files via File Manager

1. Go to **Files** → **File Manager**
2. Navigate to `/public_html`
3. Upload ALL your files:
   - `server.js`
   - `package.json`
   - `index.html`
   - `menu.html`
   - `mlogo.png`
   - `letgo.mp4`
   - `Smoke my dope fr.mp3`

## 📦 Step 5: Install Dependencies

1. In File Manager, right-click in `/public_html`
2. Select **Terminal** (or use SSH if available)
3. Run these commands:

```bash
cd public_html
npm install
```

## 🚀 Step 6: Start Your App

1. Go back to **Node.js** section
2. Click **Restart** button
3. Your app should now be running!

## 🔧 Step 7: Test Your Live Site

1. Visit your domain: `yourdomain.com`
2. Login with: `test` / `testing123`
3. Navigate to the video page
4. Watch the views counter in action!

## 📊 How Views Tracking Works

- **Global Counter**: Views are shared across all users worldwide
- **Persistent**: Stored in `views.json` file (auto-created)
- **Unique**: Each user can only increment once per session
- **Real-time**: Updates immediately when someone views

## 🐛 Troubleshooting

### If you get "Module not found" errors:
- Make sure you ran `npm install` in the terminal
- Check that `node_modules` folder was created

### If the app won't start:
- Verify `server.js` is in the root directory
- Check that `package.json` has the correct start script
- Look at the error logs in Hostinger's Node.js section

### If views aren't counting:
- Check browser console for errors
- Verify the API endpoints are working
- Make sure `views.json` file is writable

## 🔒 Security Notes

- Views are stored locally on your server
- Each user can only increment once per session
- No sensitive data is exposed
- API endpoints are simple and secure

## 📈 Next Steps

Once deployed, you can:
- Monitor views in real-time
- Add more videos with individual counters
- Implement user analytics
- Add admin panel for view management

## 🆘 Need Help?

- Check Hostinger's Node.js documentation
- Look at the error logs in your control panel
- Test locally first with `npm start`

Your video views tracker will now work globally across all users visiting your live site! 🎉 