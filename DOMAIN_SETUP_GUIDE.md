# Domain Setup Guide for praanav.in

This guide shows you how to set up App Links for testing using your domain `praanav.in`.

## ✅ Code Already Updated

The following files have been updated to use `praanav.in`:
- ✅ `lib/book_details.dart` - Link generation uses `https://praanav.in/book?bookId={bookId}`
- ✅ `android/app/src/main/AndroidManifest.xml` - App Links intent filter configured for `praanav.in`

## 📋 Required Domain Files

You need to host these two files on your `praanav.in` domain:

### 1. Android Digital Asset Links

**File Location:** `https://praanav.in/.well-known/assetlinks.json`

**File Content:**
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

✅ **Ready to use!** This file has been created as `assetlinks.json` in your project root with your actual fingerprints:
- **Debug SHA256:** `65:47:A9:67:58:CF:70:A1:6B:2A:16:DE:69:D7:6F:6E:22:0A:5C:1D:C3:92:90:57:32:C1:42:AE:05:38:6B:27`
- **Release SHA256:** `5E:72:B9:2C:40:82:82:F2:9A:F1:AC:06:1F:1E:1A:F4:B6:3F:17:9F:99:95:A1:E9:6A:80:00:30:38:0E:68:8A`

**How to Get SHA256 Fingerprints:**

**For Debug Builds (Testing):**
```bash
# Windows PowerShell
keytool -list -v -keystore "$env:USERPROFILE\.android\debug.keystore" -alias androiddebugkey -storepass android -keypass android

# Windows CMD
keytool -list -v -keystore "%USERPROFILE%\.android\debug.keystore" -alias androiddebugkey -storepass android -keypass android

# macOS/Linux
keytool -list -v -keystore ~/.android/debug.keystore -alias androiddebugkey -storepass android -keypass android
```

Look for the line that says `SHA256:` and copy that value.

**For Release Builds:**
```bash
# Your release keystore (already extracted):
keytool -list -v -keystore "E:/Pranav/InternshipFreelancing/TeamVisionApp/teamvision.jks" -alias teamvision -storepass teamvisionffg@2023
```

✅ **Fingerprints already extracted:**
- **Debug:** Already retrieved from debug.keystore
- **Release:** Already retrieved from teamvision.jks (alias: teamvision)

**Important Requirements:**
- ✅ File must be accessible via HTTPS (not HTTP)
- ✅ Content-Type header must be `application/json`
- ✅ No redirects allowed (must be direct access)
- ✅ Must be accessible without authentication
- ✅ File must be exactly at `/.well-known/assetlinks.json` (case-sensitive)

**Example Server Configuration (Nginx):**
```nginx
location /.well-known/assetlinks.json {
    add_header Content-Type application/json;
    return 200 '[{"relation":["delegate_permission/common.handle_all_urls"],"target":{"namespace":"android_app","package_name":"com.team_vision.audio_library","sha256_cert_fingerprints":["YOUR_FINGERPRINT"]}}]';
}
```

### 2. iOS Apple App Site Association

**File Location:** `https://praanav.in/.well-known/apple-app-site-association`

**⚠️ CRITICAL:** The filename must NOT have a `.json` extension!

**File Content:**
```json
{
  "applinks": {
    "apps": [],
    "details": [
      {
        "appID": "TEAM_ID.com.team_vision.audio_library",
        "paths": [
          "/book*"
        ]
      }
    ]
  }
}
```

**How to Get Apple Team ID:**
1. Go to [Apple Developer Portal](https://developer.apple.com/account)
2. Sign in with your Apple Developer account
3. Click on **Membership** in the left sidebar
4. Your **Team ID** is displayed there (format: `ABC123DEF4`)

**Important Requirements:**
- ✅ File must be accessible via HTTPS (not HTTP)
- ✅ Content-Type header should be `application/json`
- ✅ **NO `.json` extension** in the filename!
- ✅ File size must be less than 128KB
- ✅ Must be accessible without authentication
- ✅ File must be exactly at `/.well-known/apple-app-site-association` (case-sensitive)

**Example Server Configuration (Nginx):**
```nginx
location /.well-known/apple-app-site-association {
    add_header Content-Type application/json;
    return 200 '{"applinks":{"apps":[],"details":[{"appID":"TEAM_ID.com.team_vision.audio_library","paths":["/book*"]}]}}';
}
```

## 🧪 Testing Domain Files

### Test Android Digital Asset Links

Visit this URL in your browser:
```
https://digitalassetlinks.googleapis.com/v1/statements:list?source.web.site=https://praanav.in&relation=delegate_permission/common.handle_all_urls
```

**Expected Result:**
You should see a JSON response with your app's package name and fingerprints.

**If it fails:**
- Check that the file is accessible at `https://praanav.in/.well-known/assetlinks.json`
- Verify the JSON is valid (use a JSON validator)
- Check that SHA256 fingerprints are correct
- Ensure file is served over HTTPS

### Test iOS Apple App Site Association

Visit this URL in your browser:
```
https://praanav.in/.well-known/apple-app-site-association
```

**Expected Result:**
You should see the JSON content you uploaded.

**If it fails:**
- Check that the file is accessible
- Verify the filename has NO `.json` extension
- Check that Content-Type is `application/json`
- Ensure file is served over HTTPS

## 📱 Testing App Links

### Test on Android

```bash
# Test deep link
adb shell am start -a android.intent.action.VIEW \
  -d "https://praanav.in/book?bookId=test123"
```

**Expected Behavior:**
- If app is installed: Opens the app and navigates to book details
- If app is not installed: Opens browser (you can add a fallback page later)

### Test on iOS (Simulator)

```bash
xcrun simctl openurl booted "https://praanav.in/book?bookId=test123"
```

**Expected Behavior:**
- If app is installed: Opens the app and navigates to book details
- If app is not installed: Opens Safari

## 🔧 iOS Xcode Configuration

1. Open `ios/Runner.xcworkspace` in Xcode
2. Select the **Runner** project in the left sidebar
3. Select the **Runner** target
4. Go to the **Signing & Capabilities** tab
5. Click **+ Capability**
6. Search for and add **Associated Domains**
7. Click the **+** button under Associated Domains
8. Add: `applinks:praanav.in`
9. Build and run the app

## 📝 Quick Checklist

- [ ] Get SHA256 fingerprint from debug keystore
- [ ] Get SHA256 fingerprint from release keystore (if applicable)
- [ ] Create `assetlinks.json` file with fingerprints
- [ ] Upload to `https://praanav.in/.well-known/assetlinks.json`
- [ ] Verify Android file is accessible and valid
- [ ] Get Apple Team ID from Apple Developer Portal
- [ ] Create `apple-app-site-association` file (NO .json extension!)
- [ ] Upload to `https://praanav.in/.well-known/apple-app-site-association`
- [ ] Verify iOS file is accessible and valid
- [ ] Configure Associated Domains in Xcode
- [ ] Test Android App Links
- [ ] Test iOS Universal Links

## 🚀 Production Considerations

When you're ready to switch to production domain (`teamvision.co.in`):

1. Update `lib/book_details.dart` - change domain in `createBookShareLink()`
2. Update `android/app/src/main/AndroidManifest.xml` - change host in intent filter
3. Update Xcode Associated Domains - change to `applinks:teamvision.co.in`
4. Upload domain verification files to `teamvision.co.in` instead of `praanav.in`

## 💡 Tips

1. **Start with Debug Fingerprint Only:** For initial testing, you can use just the debug fingerprint. Add release fingerprint later.

2. **Test File Accessibility First:** Before testing in the app, make sure the files are accessible via browser.

3. **Use curl to Test:**
   ```bash
   curl -I https://praanav.in/.well-known/assetlinks.json
   curl -I https://praanav.in/.well-known/apple-app-site-association
   ```
   Check that Content-Type is `application/json`.

4. **Validate JSON:** Use an online JSON validator to ensure your files are valid JSON.

5. **Check HTTPS:** Both files MUST be served over HTTPS. HTTP will not work.

## ❓ Troubleshooting

**Android Links Not Working:**
- Verify `assetlinks.json` is accessible
- Check SHA256 fingerprint matches exactly
- Wait a few minutes after uploading (Android caches verification)
- Clear app data and reinstall app
- Check Android logs: `adb logcat | grep IntentFilter`

**iOS Links Not Working:**
- Verify `apple-app-site-association` is accessible (NO .json extension!)
- Check Team ID is correct
- Verify Associated Domains is configured in Xcode
- Rebuild app after adding Associated Domains
- Test on real device (simulator sometimes has issues)

**Both Not Working:**
- Ensure files are served over HTTPS
- Check Content-Type headers
- Verify JSON is valid
- Check file paths are exactly `/.well-known/assetlinks.json` and `/.well-known/apple-app-site-association`

