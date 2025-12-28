#!/bin/bash
# Test script to check assetlinks.json headers
# Run this after deployment to verify Content-Type

echo "Testing assetlinks.json headers..."
echo ""

# Test 1: Check headers
echo "1. Checking HTTP headers:"
curl -I https://praanav.in/.well-known/assetlinks.json
echo ""

# Test 2: Check full response
echo "2. Checking full response:"
curl -v https://praanav.in/.well-known/assetlinks.json 2>&1 | grep -i "content-type"
echo ""

# Test 3: Test as Google Bot
echo "3. Testing as Google Bot:"
curl -A "Googlebot/2.1" -I https://praanav.in/.well-known/assetlinks.json
echo ""

# Test 4: Validate JSON
echo "4. Validating JSON content:"
curl -s https://praanav.in/.well-known/assetlinks.json | python -m json.tool
echo ""

echo "Done! Check that Content-Type is 'application/json'"

