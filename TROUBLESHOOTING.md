# Troubleshooting Android App Links Verification

## Current Issue

The `assetlinks.json` file is accessible via browser at `https://praanav.in/.well-known/assetlinks.json`, but Google's verification API returns a 404 error.

## Common Causes & Solutions

### 1. Server Configuration Issues

**Problem:** Server might not be serving the file correctly for automated requests (bots/crawlers).

**Solutions:**

#### Check HTTP Headers
The file must be served with correct headers:
```bash
curl -I https://praanav.in/.well-known/assetlinks.json
```

**Required Headers:**
- ✅ Status: `200 OK` (not 301, 302, or 404)
- ✅ Content-Type: `application/json` (not `text/plain` or `text/html`)
- ✅ No redirects (should be direct access)

#### Nginx Configuration Example
```nginx
location /.well-known/assetlinks.json {
    add_header Content-Type application/json;
    add_header Access-Control-Allow-Origin *;
    return 200 '[{"relation":["delegate_permission/common.handle_all_urls"],"target":{"namespace":"android_app","package_name":"com.team_vision.audio_library","sha256_cert_fingerprints":["65:47:A9:67:58:CF:70:A1:6B:2A:16:DE:69:D7:6F:6E:22:0A:5C:1D:C3:92:90:57:32:C1:42:AE:05:38:6B:27","5E:72:B9:2C:40:82:82:F2:9A:F1:AC:06:1F:1E:1A:F4:B6:3F:17:9F:99:95:A1:E9:6A:80:00:30:38:0E:68:8A"]}}]';
}
```

**Or serve from file:**
```nginx
location /.well-known/assetlinks.json {
    add_header Content-Type application/json;
    root /path/to/your/website;
}
```

#### Apache Configuration Example
```apache
<Location "/.well-known/assetlinks.json">
    Header set Content-Type "application/json"
</Location>
```

Or create `.htaccess` in `.well-known` folder:
```apache
<Files "assetlinks.json">
    Header set Content-Type "application/json"
</Files>
```

### 2. User-Agent Blocking

**Problem:** Server might be blocking Google's bot user-agent.

**Solution:** Ensure your server allows requests from:
- `Googlebot`
- `Google-AssetLinks`
- General bot user agents

### 3. SSL/TLS Issues

**Problem:** Server might have SSL/TLS configuration issues.

**Check:**
```bash
# Test SSL connection
openssl s_client -connect praanav.in:443 -servername praanav.in
```

**Ensure:**
- Valid SSL certificate
- No certificate errors
- Proper certificate chain

### 4. File Location

**Problem:** File might be in wrong location or has wrong case.

**Verify:**
- ✅ Exact path: `/.well-known/assetlinks.json` (case-sensitive)
- ✅ No trailing slash: `assetlinks.json` (not `assetlinks.json/`)
- ✅ File exists on server at correct path

### 5. Redirects

**Problem:** Server might be redirecting (HTTP to HTTPS, www to non-www, etc.).

**Test:**
```bash
# Check for redirects
curl -I https://praanav.in/.well-known/assetlinks.json
```

**Should see:** `HTTP/2 200` (not `301`, `302`, `307`, `308`)

### 6. Caching Issues

**Problem:** Google's cache might be serving old 404 response.

**Solutions:**
- Wait 24-48 hours after fixing the issue
- Ensure file is accessible before Google crawls
- Clear any CDN/server-side cache

### 7. JSON Format Issues

**Verify JSON is valid:**
```bash
# Test JSON validity
curl https://praanav.in/.well-known/assetlinks.json | python -m json.tool
```

**Current file format (should work):**
```json
[{
  "relation": ["delegate_permission/common.handle_all_urls"],
  "target": {
    "namespace": "android_app",
    "package_name": "com.team_vision.audio_library",
    "sha256_cert_fingerprints": [
      "65:47:A9:67:58:CF:70:A1:6B:2A:16:DE:69:D7:6F:6E:22:0A:5C:1D:C3:92:90:57:32:C1:42:AE:05:38:6B:27",
      "5E:72:B9:2C:40:82:82:F2:9A:F1:AC:06:1F:1E:1A:F4:B6:3F:17:9F:99:95:A1:E9:6A:80:00:30:38:0E:68:8A"
    ]
  }
}]
```

### 8. Firewall/Cloudflare/CDN Issues

**If using Cloudflare or similar:**
- Ensure `.well-known` folder is not blocked
- Disable bot protection for `.well-known` paths
- Check firewall rules allow Google's IPs

**Cloudflare Page Rules Example:**
- URL: `praanav.in/.well-known/*`
- Settings:
  - Security Level: Medium or Lower
  - Cache Level: Bypass
  - Browser Integrity Check: Off

## Step-by-Step Debugging

### Step 1: Test File Accessibility
```bash
# Test if file is accessible
curl -v https://praanav.in/.well-known/assetlinks.json
```

**Check output for:**
- Status code: Should be `200 OK`
- Content-Type header: Should be `application/json`
- Actual content: Should match your JSON

### Step 2: Test Without Redirects
```bash
# Follow redirects and show final URL
curl -L -I https://praanav.in/.well-known/assetlinks.json
```

### Step 3: Test as Google Bot
```bash
# Simulate Google's bot request
curl -A "Googlebot/2.1" https://praanav.in/.well-known/assetlinks.json
```

### Step 4: Validate JSON
```bash
# Download and validate JSON
curl https://praanav.in/.well-known/assetlinks.json | python -m json.tool
```

### Step 5: Check Server Logs
Look at your server logs when accessing the file:
- Check for 404 errors
- Check user-agent strings
- Check for any blocking rules

## Quick Fixes to Try

1. **Ensure file exists at exact path:**
   ```
   /.well-known/assetlinks.json
   ```

2. **Set correct Content-Type:**
   ```
   Content-Type: application/json
   ```

3. **Ensure 200 status (not redirect):**
   ```
   HTTP/1.1 200 OK
   ```

4. **Allow Google bot access:**
   - Don't block `.well-known` in robots.txt
   - Don't block Google's user-agents
   - Don't require authentication

5. **Test with curl:**
   ```bash
   curl -I https://praanav.in/.well-known/assetlinks.json
   ```
   
   Should return:
   ```
   HTTP/2 200
   content-type: application/json
   ```

## Verification After Fix

After fixing server issues, verify again:
```
https://digitalassetlinks.googleapis.com/v1/statements:list?source.web.site=https://praanav.in&relation=delegate_permission/common.handle_all_urls
```

**Expected successful response:**
```json
{
  "statements": [
    {
      "source": {
        "web": {
          "site": "https://praanav.in"
        }
      },
      "relation": "delegate_permission/common.handle_all_urls",
      "target": {
        "android_app": {
          "package_name": "com.team_vision.audio_library",
          "certificate": {
            "sha256_fingerprint": "..."
          }
        }
      }
    }
  ],
  "maxAge": "86400.000s"
}
```

## Alternative: Test Without Verification

Even if Google's verification fails initially, you can still test App Links locally:

```bash
# Test on Android device/emulator
adb shell am start -a android.intent.action.VIEW \
  -d "https://praanav.in/book?bookId=test123"
```

If the app opens, App Links is working! The Google verification is just for confirmation and might take 24-48 hours to update.

## GitHub Pages Specific Solutions

Since you're using GitHub Pages, here are specific steps:

### 1. Ensure `.nojekyll` file exists
This bypasses Jekyll processing and ensures `.well-known` is served correctly.

### 2. Verify `_config.yml` includes `.well-known`
```yaml
include:
  - .well-known
```

### 3. GitHub Pages automatically sets Content-Type
GitHub Pages should automatically serve `.json` files with `Content-Type: application/json`. However, if it's not working:

**Option A: Wait for cache to clear**
- GitHub Pages caches aggressively
- Wait 10-15 minutes after pushing changes
- Clear browser cache and test again

**Option B: Force rebuild**
- Go to repository Settings → Pages
- Temporarily change source branch and change it back
- This forces a fresh build

### 4. Check robots.txt
Ensure `.well-known` is not blocked:
```txt
User-agent: *
Allow: /.well-known/
```

### 5. Verify deployment
Check that files are actually deployed:
- Visit: `https://praanav.in/.well-known/assetlinks.json` in browser
- Should see JSON content (not 404)
- View page source to ensure it's actual JSON, not HTML error page

