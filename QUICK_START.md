# Quick Start Guide

## 🚀 Quick Setup (5 Minutes)

### Step 1: Install MySQL
Download and install MySQL from: https://dev.mysql.com/downloads/installer/

### Step 2: Setup Database
Open MySQL Command Line or MySQL Workbench and run:
```sql
CREATE DATABASE career_recommendation_db;
USE career_recommendation_db;

-- Copy and paste all SQL from database_setup.sql
```

Or use command line:
```bash
mysql -u root -p < database_setup.sql
```

### Step 3: Run Setup Script
```bash
setup.bat
```

This will:
- Install all Python dependencies
- Train the ML model
- Create necessary directories

### Step 4: Start Application
```bash
run.bat
```

Or manually:
```bash
python app.py
```

### Step 5: Access the System
Open your browser and visit: **http://127.0.0.1:5000**

## 🎓 Test Accounts

### Student Account
You need to register first at: http://127.0.0.1:5000/student_register

### Admin Account
- URL: http://127.0.0.1:5000/admin_login
- Username: `admin`
- Password: `admin123`

## 📊 Sample Test Data for Assessment

Try these values for a quick test:

**Academic Performance:**
- Mathematics: 90
- Science: 85
- Programming: 95
- Networking: 50

**Interests:** Check these boxes
- ✅ AI & Machine Learning
- ✅ Cloud Computing

**Personality:** Analytical

**Expected Result:** AI/ML Engineer or Data Scientist

## 🐛 Common Issues

### MySQL Connection Error
1. Make sure MySQL server is running
2. Update credentials in `app.py`:
```python
app.config['MYSQL_PASSWORD'] = 'your_password_here'
```

### Port 5000 Already in Use
Change port in `app.py`:
```python
app.run(debug=True, port=5001)
```

### Model File Not Found
Run:
```bash
python train_model.py
```

## 📱 Features to Try

1. **Student Portal**
   - Register new account
   - Complete career assessment
   - View top 3 career recommendations
   - Explore career roadmap
   - Print results

2. **Admin Dashboard**
   - View total statistics
   - Analyze career distribution charts
   - Search student records
   - Track assessment trends

## 🎨 UI Features

- Animated particle background
- Glassmorphism design
- Smooth hover effects
- Responsive on all devices
- Professional icons and charts

## 🔥 Tips

1. Fill all form fields for best results
2. Be honest with your marks and interests
3. Explore all 7 career paths available
4. Check out the recommended courses
5. Use admin dashboard to see trends

---

**Need Help?** Check README.md for detailed documentation!
