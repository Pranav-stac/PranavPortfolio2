# App Links Setup - Complete Checklist

## ✅ Files Created/Updated

### Required Files (Must be committed):
1. ✅ `.well-known/assetlinks.json` - Android App Links configuration
2. ✅ `.well-known/apple-app-site-association` - iOS Universal Links configuration
3. ✅ `_config.yml` - GitHub Pages config to include `.well-known` directory
4. ✅ `.nojekyll` - Bypasses Jekyll processing for better compatibility
5. ✅ `robots.txt` - Updated to explicitly allow `.well-known` directory

### Optional Files (Reference):
- `assetlinks.json` (root) - Backup copy
- `apple-app-site-association` (root) - Backup copy
- `TROUBLESHOOTING.md` - Comprehensive troubleshooting guide
- `DOMAIN_SETUP_GUIDE.md` - Original setup guide

## 🚀 Next Steps

### 1. Commit and Push All Changes
```bash
git add .well-known/ _config.yml .nojekyll robots.txt
git commit -m "Complete App Links setup for praanav.in - Add .well-known directory and GitHub Pages configuration"
git push
```

### 2. Wait for GitHub Pages Deployment
- Check deployment status: Repository → Actions tab
- Wait 5-10 minutes for deployment to complete
- GitHub Pages usually rebuilds automatically after push

### 3. Verify File Accessibility
After deployment, test:
```bash
# Test file access
curl -I https://praanav.in/.well-known/assetlinks.json

# Should return:
# HTTP/2 200
# content-type: application/json
```

### 4. Test with Google's Validator
Visit:
```
https://digitalassetlinks.googleapis.com/v1/statements:list?source.web.site=https://praanav.in&relation=delegate_permission/common.handle_all_urls
```

**Expected:** Should show both certificate fingerprints

**If still showing 404:**
- Wait 15-30 minutes (Google caches aggressively)
- Clear browser cache
- Try again later (can take up to 24-48 hours)

### 5. Test App Links in Your App
Even if Google's validator shows errors, test directly:
```bash
# Android
adb shell am start -a android.intent.action.VIEW \
  -d "https://praanav.in/book?bookId=test123"
```

If the app opens, **App Links is working!** The validator is just for confirmation.

## 📋 Current Configuration

### Android App Links
- **Package Name:** `com.team_vision.audio_library`
- **Debug Fingerprint:** `65:47:A9:67:58:CF:70:A1:6B:2A:16:DE:69:D7:6F:6E:22:0A:5C:1D:C3:92:90:57:32:C1:42:AE:05:38:6B:27`
- **Release Fingerprint:** `5E:72:B9:2C:40:82:82:F2:9A:F1:AC:06:1F:1E:1A:F4:B6:3F:17:9F:99:95:A1:E9:6A:80:00:30:38:0E:68:8A`
- **Domain:** `praanav.in`
- **Path Pattern:** `/book*`

### iOS Universal Links
- **App ID:** `TEAM_ID.com.team_vision.audio_library` (⚠️ Replace `TEAM_ID` with your actual Apple Team ID)
- **Domain:** `praanav.in`
- **Path Pattern:** `/book*`

## ⚠️ Important Notes

1. **GitHub Pages Limitations:**
   - `.htaccess` files don't work on GitHub Pages
   - Content-Type headers are set automatically for `.json` files
   - `.nojekyll` ensures dot-directories are served correctly

2. **Caching:**
   - Google's validator caches results for 24-48 hours
   - If file is accessible but validator shows 404, wait and try again
   - Your app will work even if validator shows errors initially

3. **iOS Setup:**
   - Replace `TEAM_ID` in `.well-known/apple-app-site-association` with your actual Apple Team ID
   - Configure Associated Domains in Xcode: `applinks:praanav.in`

## 🔍 Troubleshooting

If issues persist after deployment:
1. Check `TROUBLESHOOTING.md` for detailed solutions
2. Verify files are accessible in browser
3. Check GitHub Pages deployment logs
4. Wait for cache to clear (24-48 hours)
5. Test App Links directly in your app (most reliable test)

## ✅ Success Indicators

You'll know it's working when:
- ✅ File accessible at `https://praanav.in/.well-known/assetlinks.json`
- ✅ Returns JSON content (not HTML error page)
- ✅ Content-Type header is `application/json`
- ✅ Google validator shows your app (may take 24-48 hours)
- ✅ App opens when clicking deep links (most important!)

