# PowerShell script to test assetlinks.json headers
# Run this after deployment to verify Content-Type

Write-Host "Testing assetlinks.json headers..." -ForegroundColor Cyan
Write-Host ""

# Test 1: Check headers
Write-Host "1. Checking HTTP headers:" -ForegroundColor Yellow
$response = Invoke-WebRequest -Uri "https://praanav.in/.well-known/assetlinks.json" -Method Head
Write-Host "Status Code: $($response.StatusCode)"
Write-Host "Content-Type: $($response.Headers['Content-Type'])"
Write-Host ""

# Test 2: Check full response
Write-Host "2. Checking full response:" -ForegroundColor Yellow
$fullResponse = Invoke-WebRequest -Uri "https://praanav.in/.well-known/assetlinks.json"
Write-Host "Content-Type: $($fullResponse.Headers['Content-Type'])"
Write-Host "Content Length: $($fullResponse.Content.Length)"
Write-Host ""

# Test 3: Test as Google Bot
Write-Host "3. Testing as Google Bot:" -ForegroundColor Yellow
$headers = @{
    'User-Agent' = 'Googlebot/2.1'
}
$botResponse = Invoke-WebRequest -Uri "https://praanav.in/.well-known/assetlinks.json" -Method Head -Headers $headers
Write-Host "Status Code: $($botResponse.StatusCode)"
Write-Host "Content-Type: $($botResponse.Headers['Content-Type'])"
Write-Host ""

# Test 4: Validate JSON
Write-Host "4. Validating JSON content:" -ForegroundColor Yellow
try {
    $jsonContent = Invoke-RestMethod -Uri "https://praanav.in/.well-known/assetlinks.json"
    Write-Host "[OK] JSON is valid!" -ForegroundColor Green
    $jsonContent | ConvertTo-Json -Depth 10
} catch {
    Write-Host "[ERROR] JSON validation failed: $_" -ForegroundColor Red
}
Write-Host ""

Write-Host "Done! Check that Content-Type is application/json" -ForegroundColor Cyan

