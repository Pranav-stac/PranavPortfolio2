# Deployment Checklist for App Links

## Current Status
- ✅ `.well-known/assetlinks.json` - Created locally
- ✅ `.well-known/apple-app-site-association` - Created locally  
- ✅ `assetlinks.json` - Exists in root (accessible at https://praanav.in/assetlinks.json)
- ✅ `apple-app-site-association` - Created in root
- ✅ `.htaccess` - Updated with rewrite rules and Content-Type headers

## Issue
Android is getting 404 when accessing `https://praanav.in/.well-known/assetlinks.json`

## Solutions

### Option 1: Deploy .well-known Directory (Recommended)
The `.well-known` directory must be deployed to your server. Make sure:
1. The `.well-known` directory is committed to git
2. The files are pushed to your repository
3. Your hosting service serves the `.well-known` directory

**Verify deployment:**
```bash
# Check if .well-known directory is in git
git ls-files .well-known/

# If not tracked, add it:
git add .well-known/
git commit -m "Add .well-known directory for App Links"
git push
```

### Option 2: Verify Rewrite Rules Work
The `.htaccess` file has rewrite rules that should serve `/assetlinks.json` when accessing `/.well-known/assetlinks.json`. 

**To test if rewrite rules work:**
1. Ensure your server supports Apache mod_rewrite
2. Verify `.htaccess` is being processed
3. Test the URL: `https://praanav.in/.well-known/assetlinks.json`

**If rewrite rules don't work:**
- Your hosting might not support `.htaccess` (e.g., GitHub Pages, Netlify)
- You'll need to use hosting-specific configuration

### Option 3: Hosting-Specific Configuration

#### For GitHub Pages:
GitHub Pages doesn't support `.htaccess`. You need to:
1. Ensure `.well-known` directory is in your repository
2. Files will be served directly from `.well-known/` directory
3. No rewrite rules needed

#### For Netlify:
Create `netlify.toml` or use `_headers` file:
```toml
[[redirects]]
  from = "/.well-known/assetlinks.json"
  to = "/assetlinks.json"
  status = 200
  force = true
  headers = {Content-Type = "application/json"}

[[redirects]]
  from = "/.well-known/apple-app-site-association"
  to = "/apple-app-site-association"
  status = 200
  force = true
  headers = {Content-Type = "application/json"}
```

#### For Apache Server:
The current `.htaccess` should work. Verify:
1. `mod_rewrite` is enabled
2. `.htaccess` files are allowed
3. Files are deployed

## Testing

After deployment, test:

1. **Direct file access:**
   - https://praanav.in/.well-known/assetlinks.json
   - Should return JSON (not 404)

2. **Android validator:**
   - https://digitalassetlinks.googleapis.com/v1/statements:list?source.web.site=https://praanav.in&relation=delegate_permission/common.handle_all_urls
   - Should show your app package and fingerprints

3. **Content-Type header:**
   ```bash
   curl -I https://praanav.in/.well-known/assetlinks.json
   ```
   Should show: `Content-Type: application/json`

## Next Steps

1. **Commit and push all files:**
   ```bash
   git add .well-known/ .htaccess assetlinks.json apple-app-site-association
   git commit -m "Add App Links configuration"
   git push
   ```

2. **Wait for deployment** (usually a few minutes)

3. **Test the URLs** listed above

4. **If still getting 404:**
   - Check your hosting service documentation
   - Verify the `.well-known` directory is accessible
   - Check server logs for errors
   - Consider using hosting-specific redirect configuration

