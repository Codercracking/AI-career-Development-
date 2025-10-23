# 🧪 Testing Guide - AI Career Recommendation System

## 📋 Pre-Testing Checklist

- [ ] Python 3.8+ installed
- [ ] MySQL server running
- [ ] All dependencies installed (`pip install -r requirements.txt`)
- [ ] Database created and configured
- [ ] ML model trained (`python train_model.py`)
- [ ] Flask app can start (`python app.py`)

## 🔧 Unit Testing

### Test 1: Database Connection
```python
# Test MySQL connection
import mysql.connector

try:
    connection = mysql.connector.connect(
        host='localhost',
        user='root',
        password='',  # Your password
        database='career_recommendation_db'
    )
    print("✅ Database connection successful!")
    connection.close()
except Exception as e:
    print(f"❌ Database connection failed: {e}")
```

### Test 2: ML Model Loading
```python
# Test model loading
import joblib

try:
    model = joblib.load('models/career_model.pkl')
    preprocessor = joblib.load('models/preprocessor.pkl')
    print("✅ Model loaded successfully!")
    print(f"Model classes: {model.classes_}")
except Exception as e:
    print(f"❌ Model loading failed: {e}")
```

### Test 3: Prediction Function
```python
# Test prediction
import numpy as np
import joblib

model = joblib.load('models/career_model.pkl')
preprocessor = joblib.load('models/preprocessor.pkl')

# Sample input: High math, science, programming, low networking, interested in AI
test_input = np.array([[90, 85, 95, 50, 1, 0, 0, 0, 0, 0]])
scaled_input = preprocessor.transform(test_input)
prediction = model.predict(scaled_input)[0]
probability = model.predict_proba(scaled_input)[0].max()

print(f"✅ Prediction: {prediction}")
print(f"✅ Confidence: {probability * 100:.2f}%")
```

## 🌐 Functional Testing

### Test Scenario 1: Landing Page
1. Open browser: `http://127.0.0.1:5000`
2. Verify:
   - [ ] Page loads without errors
   - [ ] Animated background appears
   - [ ] Navigation bar visible
   - [ ] "Student Portal" and "Admin Dashboard" buttons work
   - [ ] All sections scroll smoothly
   - [ ] Footer displays correctly
   - [ ] Responsive on mobile (resize browser)

### Test Scenario 2: Student Registration
1. Click "Student Portal" → "Register Here"
2. Fill form:
   - Name: Test Student
   - Email: test@student.com
   - Password: test123
   - Confirm Password: test123
   - Check "Terms and Conditions"
3. Click "Register"
4. Verify:
   - [ ] Success message appears
   - [ ] Redirected to login page
   - [ ] Can see new record in database

**SQL Check:**
```sql
SELECT * FROM students WHERE email = 'test@student.com';
```

### Test Scenario 3: Student Login
1. Go to Student Login
2. Enter credentials:
   - Email: test@student.com
   - Password: test123
3. Click "Login"
4. Verify:
   - [ ] Success message appears
   - [ ] Redirected to student portal
   - [ ] Welcome message shows username
   - [ ] Assessment form loads

### Test Scenario 4: Career Assessment (AI/ML Path)
1. Login as student
2. Fill assessment form:
   - Math: 90
   - Science: 85
   - Programming: 95
   - Networking: 50
   - Check: AI & Machine Learning
   - Check: Cloud Computing
   - Personality: Analytical
   - Hobbies: "Coding, Problem-solving, Mathematics"
   - Goals: "Become an AI Engineer"
3. Click "Get Career Recommendation"
4. Verify:
   - [ ] Results appear within 2 seconds
   - [ ] Primary recommendation shown (likely AI/ML Engineer)
   - [ ] Confidence score > 70%
   - [ ] Top 3 careers displayed with progress bars
   - [ ] Career roadmap shows:
     - [ ] Required skills
     - [ ] Job roles
     - [ ] Recommended courses (clickable links)
     - [ ] Salary information
     - [ ] Future scope
   - [ ] "Print Results" button works
   - [ ] "Take Another Assessment" reloads form

**Expected Result:** AI/ML Engineer or Data Scientist

### Test Scenario 5: Career Assessment (Web Developer Path)
1. Take new assessment with:
   - Math: 70
   - Science: 75
   - Programming: 80
   - Networking: 55
   - Check: Web Development
   - Check: Design & UI/UX
   - Personality: Creative
   - Hobbies: "Web design, Graphic design"
2. Verify: Recommends Web Developer

### Test Scenario 6: Career Assessment (Cyber Security Path)
1. Take new assessment with:
   - Math: 65
   - Science: 70
   - Programming: 60
   - Networking: 85
   - Check: Cyber Security
   - Personality: Logical
   - Hobbies: "Network security, Hacking"
2. Verify: Recommends Cyber Security Specialist

### Test Scenario 7: Admin Login
1. Go to `http://127.0.0.1:5000/admin_login`
2. Enter credentials:
   - Username: admin
   - Password: admin123
3. Click "Login"
4. Verify:
   - [ ] Success message appears
   - [ ] Redirected to admin dashboard
   - [ ] Welcome message shows "Admin: admin"

### Test Scenario 8: Admin Dashboard
1. Login as admin
2. Verify statistics cards:
   - [ ] Total Students count > 0
   - [ ] Total Assessments count > 0
   - [ ] Total Careers = 7
3. Verify chart:
   - [ ] Career distribution chart displays
   - [ ] Bars show different careers
   - [ ] Hover shows tooltips
4. Verify top careers list:
   - [ ] Shows top 5 careers
   - [ ] Medal icons for top 3
   - [ ] Progress bars visible
5. Verify students table:
   - [ ] All test students appear
   - [ ] Columns: ID, Name, Email, Career, Confidence, Date
   - [ ] Data is accurate
6. Test search:
   - [ ] Type "test" in search box
   - [ ] Table filters in real-time
   - [ ] Shows matching results only

### Test Scenario 9: Logout
1. Click "Logout" button (student or admin)
2. Verify:
   - [ ] Redirected to home page
   - [ ] Session cleared
   - [ ] Cannot access protected pages

## 📱 Responsive Testing

### Mobile Devices (320px - 767px)
- [ ] Navigation collapses to hamburger menu
- [ ] Forms stack vertically
- [ ] Cards are full-width
- [ ] Text is readable
- [ ] Buttons are tap-friendly
- [ ] Charts resize properly

### Tablets (768px - 991px)
- [ ] 2-column layout for cards
- [ ] Navigation shows all items
- [ ] Tables scroll horizontally if needed

### Desktop (992px+)
- [ ] Full 3-column layout
- [ ] All features visible
- [ ] Optimal spacing and sizing

## 🎨 UI/UX Testing

### Animations
- [ ] Particle background animates smoothly
- [ ] Cards fade in on scroll
- [ ] Hover effects work on all interactive elements
- [ ] Progress bars animate
- [ ] Smooth page transitions

### Accessibility
- [ ] All form fields have labels
- [ ] Tab navigation works
- [ ] Color contrast is sufficient
- [ ] Icons have tooltips/labels
- [ ] Error messages are clear

## 🔒 Security Testing

### Authentication
- [ ] Cannot access student portal without login
- [ ] Cannot access admin dashboard without login
- [ ] Wrong credentials show error
- [ ] Passwords are hashed in database
- [ ] Sessions expire on logout

### Input Validation
- [ ] Email validation works
- [ ] Password minimum length enforced (6 chars)
- [ ] Marks must be 0-100
- [ ] SQL injection prevented
- [ ] XSS prevented

## ⚡ Performance Testing

### Load Time
- [ ] Landing page loads < 2 seconds
- [ ] Student portal loads < 2 seconds
- [ ] Admin dashboard loads < 3 seconds
- [ ] Prediction returns < 1 second

### Database Queries
- [ ] Students table query < 500ms
- [ ] Analytics query < 500ms
- [ ] Prediction save < 200ms

## 🐛 Error Handling Testing

### Test Invalid Scenarios:

1. **Wrong Login Credentials**
   - Enter wrong email/password
   - Verify: Error message shown

2. **Duplicate Email Registration**
   - Register with existing email
   - Verify: Error message shown

3. **Empty Form Submission**
   - Submit form without filling fields
   - Verify: Browser validation prevents submission

4. **Invalid Marks**
   - Enter marks > 100 or < 0
   - Verify: Validation error

5. **Network Error**
   - Turn off internet (after page load)
   - Submit form
   - Verify: Error handling message

6. **Database Down**
   - Stop MySQL
   - Try to use app
   - Verify: Graceful error handling

## 📊 Data Integrity Testing

### Verify Database Records:

```sql
-- Check all tables have data
SELECT COUNT(*) FROM students;
SELECT COUNT(*) FROM student_inputs;
SELECT COUNT(*) FROM predictions;
SELECT COUNT(*) FROM admins;

-- Verify relationships
SELECT s.name, si.math_marks, p.predicted_career 
FROM students s
LEFT JOIN student_inputs si ON s.id = si.student_id
LEFT JOIN predictions p ON s.id = p.student_id;

-- Check data consistency
SELECT * FROM predictions WHERE confidence < 0 OR confidence > 100;
```

## ✅ Test Results Template

### Test Date: _______________
### Tester: _______________

| Test Case | Status | Notes |
|-----------|--------|-------|
| Landing Page | ☐ Pass ☐ Fail | |
| Registration | ☐ Pass ☐ Fail | |
| Login | ☐ Pass ☐ Fail | |
| Assessment - AI Path | ☐ Pass ☐ Fail | |
| Assessment - Web Path | ☐ Pass ☐ Fail | |
| Assessment - Cyber Path | ☐ Pass ☐ Fail | |
| Admin Login | ☐ Pass ☐ Fail | |
| Admin Dashboard | ☐ Pass ☐ Fail | |
| Responsive Mobile | ☐ Pass ☐ Fail | |
| Responsive Tablet | ☐ Pass ☐ Fail | |
| Animations | ☐ Pass ☐ Fail | |
| Security | ☐ Pass ☐ Fail | |
| Performance | ☐ Pass ☐ Fail | |

## 🎯 Acceptance Criteria

The system is ready for deployment when:
- [ ] All test scenarios pass
- [ ] No critical bugs
- [ ] UI is responsive on all devices
- [ ] Performance meets benchmarks
- [ ] Security tests pass
- [ ] Documentation is complete
- [ ] Database is properly configured
- [ ] ML model accuracy > 90%

## 🔍 Debugging Tips

### Common Issues:

1. **"ImportError: No module named flask"**
   - Solution: `pip install -r requirements.txt`

2. **"Can't connect to MySQL server"**
   - Check if MySQL is running
   - Verify credentials in app.py

3. **"Model file not found"**
   - Run: `python train_model.py`

4. **"Port 5000 already in use"**
   - Change port in app.py or kill process

5. **"Session not found"**
   - Clear browser cookies
   - Check secret_key in app.py

### Debug Mode:
Enable detailed error messages:
```python
# In app.py
app.run(debug=True)
```

### Check Logs:
```bash
# Flask console output
python app.py

# Browser console (F12)
# Check for JavaScript errors
```

## 📝 Test Report Format

After testing, create a report:

```
=== TEST REPORT ===
Date: [Date]
Version: 1.0
Tester: [Name]

Summary:
- Total Tests: XX
- Passed: XX
- Failed: XX
- Pass Rate: XX%

Critical Issues:
1. [Issue description]
2. [Issue description]

Minor Issues:
1. [Issue description]

Recommendations:
1. [Recommendation]
2. [Recommendation]

Overall Status: READY / NOT READY
```

---

**Happy Testing! 🚀**

Remember: Thorough testing ensures a reliable application!
