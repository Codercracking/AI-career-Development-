# 🔧 TROUBLESHOOTING GUIDE

## 🚨 Common Errors & Solutions

---

## Error 1: "showPage is not defined" or "adminLogin is not defined"

### Problem:
JavaScript functions not found

### Solution:
```
1. Check if career-logic.js is in the SAME folder as index_standalone.html
2. Open index_standalone.html in a text editor
3. Scroll to the bottom
4. Make sure you see: <script src="career-logic.js"></script>
5. If not, the file link is broken
```

### Quick Fix:
Make sure all files are in the same folder:
```
AI career Developement recommendation/
├── index_standalone.html
├── admin-dashboard.html
├── career-logic.js
├── admin-logic.js
└── test-debug.html (new!)
```

---

## Error 2: Admin Dashboard Shows Blank Page

### Problem:
Admin dashboard opens but nothing appears

### Solutions:

**Step 1: Check if you logged in**
```
1. Open index_standalone.html
2. Click "Admin" button (top right)
3. Login with: admin / admin123
4. Then dashboard should load
```

**Step 2: Check browser console**
```
1. Press F12 (opens developer tools)
2. Go to "Console" tab
3. Look for red error messages
4. Share the error with me
```

**Step 3: Check LocalStorage**
```
1. Press F12
2. Go to "Application" or "Storage" tab
3. Click "LocalStorage"
4. Check if data exists
```

---

## Error 3: "Cannot read property of null"

### Problem:
Element not found

### Solution:
```
1. Clear browser cache (Ctrl + Shift + Delete)
2. Refresh page (Ctrl + F5)
3. Try different browser
```

---

## Error 4: Charts Not Showing in Admin Dashboard

### Problem:
Graphs/charts don't appear

### Solutions:

**Check 1: Internet Connection**
```
Chart.js loads from CDN (internet required first time)
```

**Check 2: Data Exists**
```
1. Take at least one assessment as student
2. Then check admin dashboard
3. Charts need data to display
```

**Check 3: Browser Console**
```
F12 → Console → Look for Chart.js errors
```

---

## Error 5: LocalStorage Not Working

### Problem:
Data not saving

### Solutions:

**Check 1: Browser Settings**
```
1. Settings → Privacy
2. Make sure cookies/storage enabled
3. Not in incognito/private mode
```

**Check 2: Storage Full**
```
1. F12 → Application → Clear Storage
2. Clear old data
3. Try again
```

---

## Error 6: Page Styles Not Loading

### Problem:
Page looks plain/unstyled

### Solutions:

**Check 1: Internet Connection**
```
Bootstrap and Font Awesome load from CDN
Need internet for first load
```

**Check 2: CDN Links**
```
Open index_standalone.html
Check these links in <head>:
- Bootstrap CSS
- Font Awesome CSS
```

---

## 🔍 DEBUGGING STEPS

### Step 1: Use Test/Debug Page
```
1. Open test-debug.html
2. Click "Test LocalStorage"
3. Click "Test File Structure"
4. Click "View Stored Data"
5. Check results
```

### Step 2: Browser Console
```
1. Press F12
2. Check Console tab for errors
3. Check Network tab for failed loads
4. Check Application tab for data
```

### Step 3: Verify Files
```
All files in same folder?
✓ index_standalone.html
✓ admin-dashboard.html
✓ career-logic.js
✓ admin-logic.js
```

---

## 📋 QUICK CHECKLIST

Before asking for help, verify:

- [ ] All files in same folder
- [ ] Opened index_standalone.html (not admin-dashboard.html directly)
- [ ] Clicked "Admin" button to access admin
- [ ] Logged in with: admin / admin123
- [ ] Tried different browser (Chrome recommended)
- [ ] JavaScript enabled in browser
- [ ] Internet connection (for first load)
- [ ] Not in incognito/private mode
- [ ] Checked browser console (F12) for errors
- [ ] Tried test-debug.html

---

## 🆘 SPECIFIC ERROR MESSAGES

### "Failed to load resource"
**Solution:** Check internet connection, CDN might be blocked

### "Unexpected token"
**Solution:** JavaScript syntax error, file might be corrupted

### "Cannot read property 'innerHTML' of null"
**Solution:** Element not found, check if IDs match

### "QuotaExceededError"
**Solution:** LocalStorage full, clear data

### "SecurityError"
**Solution:** File protocol restrictions, use local server or browser with file access

---

## 🔄 RESET EVERYTHING

If nothing works, try complete reset:

```
1. Open test-debug.html
2. Click "Clear All Data"
3. Close browser completely
4. Delete browser cache
5. Open index_standalone.html again
6. Try fresh
```

---

## 📧 WHAT TO SHARE WHEN ASKING FOR HELP

Please provide:

1. **Exact error message** (screenshot or text)
2. **When it occurs** (opening file, clicking button, etc.)
3. **Browser & version** (Chrome 120, Firefox 121, etc.)
4. **Browser console errors** (F12 → Console → screenshot)
5. **What you tried** (from checklist above)

---

## 💡 TIPS

### Tip 1: Use Chrome
Chrome has best developer tools and LocalStorage support

### Tip 2: Check Console First
90% of errors show in console (F12)

### Tip 3: Clear Cache
When in doubt, clear cache (Ctrl + Shift + Delete)

### Tip 4: Try Incognito
Test in incognito to rule out extensions

### Tip 5: Test Step by Step
Use test-debug.html to isolate issues

---

## 🎯 MOST COMMON FIXES

### Fix 1: Files Not in Same Folder
**Move all files to same directory**

### Fix 2: Opened Wrong File
**Always start with index_standalone.html**

### Fix 3: Didn't Login as Admin
**Click "Admin" button first, then login**

### Fix 4: No Internet Connection
**Need internet for CDN resources (Bootstrap, Font Awesome, Chart.js)**

### Fix 5: Browser Doesn't Support LocalStorage
**Use modern browser (Chrome, Firefox, Edge)**

---

## ✅ VERIFICATION TESTS

### Test 1: Student Portal
```
1. Open index_standalone.html
2. Should see animated background
3. Should see "Login" and "Admin" buttons
4. Should be able to click and navigate
```

### Test 2: Admin Access
```
1. Click "Admin" button
2. Should see admin login page
3. Enter: admin / admin123
4. Should redirect to admin-dashboard.html
5. Should see charts and tables
```

### Test 3: Assessment
```
1. Register as student
2. Login
3. Click "Start Assessment"
4. Fill form
5. Submit
6. Should see results
```

---

## 🔧 ADVANCED DEBUGGING

### Check JavaScript Console
```javascript
// Open console (F12) and type:
localStorage.getItem('users')
localStorage.getItem('assessmentHistory')
localStorage.getItem('adminLoggedIn')

// Should see data or null
```

### Check If Functions Exist
```javascript
// In console, type:
typeof showPage
typeof adminLogin
typeof submitAssessment

// Should see "function", not "undefined"
```

### Test Chart.js
```javascript
// In console, type:
typeof Chart

// Should see "function", not "undefined"
```

---

## 📞 STILL STUCK?

If you've tried everything:

1. **Share the exact error** (screenshot of console)
2. **Tell me what you were doing** (step by step)
3. **Share browser info** (Chrome? Firefox? Version?)
4. **Run test-debug.html** and share results

I'll help you fix it! 🚀

---

**Remember: 90% of errors are:**
- Files not in same folder
- Didn't login as admin first
- No internet for CDN
- JavaScript disabled
- LocalStorage disabled

**Check these first!** ✅
