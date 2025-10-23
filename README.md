# 🚀 AI Career Recommendation System

A comprehensive web-based AI-powered career recommendation system that helps students discover their ideal tech career path based on academic performance, interests, personality traits, and future goals.

## ✨ Features

### 🎓 Student Portal
- **Smart Assessment Form**: Interactive form with animated UI to collect student data
- **AI-Powered Recommendations**: Machine Learning model predicts the best career path
- **Top 3 Career Options**: Get multiple career suggestions with confidence scores
- **Detailed Career Roadmap**: 
  - Required skills for each career
  - Curated online courses from Coursera, Udemy, etc.
  - Average salary information
  - Future scope and growth potential
  - Specific job roles

### 👨‍💼 Admin Dashboard
- **Analytics Overview**: Total students, assessments, and career distribution
- **Interactive Charts**: Visual representation of career trends
- **Student Management**: View all student records and their recommendations
- **Search Functionality**: Easily find and filter student records

### 🎨 Design Features
- **Animated Background**: Beautiful particle animations
- **Glass Morphism UI**: Modern glassmorphism design
- **Fully Responsive**: Works on all devices (mobile, tablet, desktop)
- **Smooth Animations**: Fade-in effects, hover animations, and transitions
- **Professional Icons**: Font Awesome icons throughout

## 🛠️ Tech Stack

**Frontend:**
- HTML5, CSS3, JavaScript
- Bootstrap 5.3.0
- Chart.js 4.4.0
- Font Awesome 6.4.0

**Backend:**
- Python 3.8+
- Flask 2.3.3
- Flask-MySQLdb 1.0.1

**Database:**
- MySQL

**Machine Learning:**
- Scikit-learn 1.3.0
- Pandas 2.0.3
- NumPy 1.24.3
- Joblib 1.3.2
- Matplotlib 3.7.2

## 📦 Installation & Setup

### Prerequisites
- Python 3.8 or higher
- MySQL Server
- pip (Python package manager)

### Step 1: Clone or Download the Project
```bash
cd "c:\Users\DELL\Desktop\AI career Developement recommendation"
```

### Step 2: Install Python Dependencies
```bash
pip install -r requirements.txt
```

### Step 3: Setup MySQL Database
1. Start MySQL server
2. Open MySQL command line or workbench
3. Run the database setup script:
```bash
mysql -u root -p < database_setup.sql
```

Or manually execute the SQL commands from `database_setup.sql`

### Step 4: Configure Database Connection
Open `app.py` and update the MySQL configuration if needed:
```python
app.config['MYSQL_HOST'] = 'localhost'
app.config['MYSQL_USER'] = 'root'
app.config['MYSQL_PASSWORD'] = ''  # Your MySQL password
app.config['MYSQL_DB'] = 'career_recommendation_db'
```

### Step 5: Train the Machine Learning Model
```bash
python train_model.py
```

This will:
- Load the dataset from `data/career_dataset.csv`
- Train a Random Forest classifier
- Save the model to `models/career_model.pkl`
- Generate visualizations (accuracy ~68% with 13 career paths)

### Step 6: Run the Application
```bash
python app.py
```

The application will start at: `http://127.0.0.1:5000`

## 🎯 Usage

### For Students:
1. Visit `http://127.0.0.1:5000`
2. Click "Student Portal"
3. Register a new account or login
4. Fill out the career assessment form:
   - Enter academic marks (Math, Science, Programming, Networking)
   - Select your interests (AI, Web Dev, Cyber Security, etc.)
   - Choose your personality type
   - Add hobbies and future goals
5. Click "Get Career Recommendation"
6. View your personalized career path with roadmap
7. Print or save your results

### For Admins:
1. Visit `http://127.0.0.1:5000/admin_login`
2. Login with credentials:
   - **Username**: `admin`
   - **Password**: `admin123`
3. View dashboard with:
   - Total students and assessments
   - Career distribution charts
   - Complete student records
   - Search and filter capabilities

## 📊 Career Paths Available

1. **AI/ML Engineer** - For analytical minds who love mathematics and programming
2. **Web Developer** - For creative individuals interested in coding and design
3. **Data Scientist** - For those who excel in math, statistics, and analysis
4. **Cyber Security Specialist** - For logical thinkers interested in security
5. **Network Engineer** - For practical individuals who like networking
6. **Mobile App Developer** - For creative coders interested in mobile platforms
7. **Cloud Engineer** - For those interested in cloud technologies and DevOps
8. **DevOps Engineer** - For those interested in automation and deployment
9. **Blockchain Developer** - For those interested in cryptocurrency and distributed systems
10. **UI/UX Designer** - For creative individuals interested in design and user experience
11. **Game Developer** - For those interested in game development and interactive media
12. **IoT Engineer** - For those interested in connected devices and sensors
13. **AR/VR Developer** - For those interested in augmented and virtual reality

## 📁 Project Structure

```
AI career Developement recommendation/
├── app.py                          # Main Flask application
├── train_model.py                  # ML model training script
├── requirements.txt                # Python dependencies
├── database_setup.sql              # Database schema
├── data/
│   └── career_dataset.csv         # Training dataset (140 samples)
├── models/
│   ├── career_model.pkl           # Trained ML model (generated)
│   ├── preprocessor.pkl           # Data preprocessor (generated)
│   ├── feature_importance.png    # Visualization (generated)
│   ├── confusion_matrix.png      # Visualization (generated)
│   └── career_distribution.png   # Visualization (generated)
├── static/
│   ├── css/
│   │   └── style.css             # Main stylesheet with animations
│   └── js/
│       ├── animations.js          # Landing page animations
│       └── student_portal.js     # Student portal functionality
└── templates/
    ├── index.html                 # Landing page
    ├── student_login.html         # Student login
    ├── student_register.html      # Student registration
    ├── student_portal.html        # Student assessment form
    ├── admin_login.html           # Admin login
    └── admin_dashboard.html       # Admin dashboard
```

## 🔧 Customization

### Add More Careers
1. Update `CAREER_ROADMAP` dictionary in `app.py`
2. Add more training data in `data/career_dataset.csv`
3. Retrain the model: `python train_model.py`

### Change Admin Password
1. Generate a new password hash:
```python
from werkzeug.security import generate_password_hash
print(generate_password_hash('your_new_password'))
```
2. Update the hash in `database_setup.sql`

### Modify UI Colors
Edit `static/css/style.css` and change gradient colors:
```css
.gradient-text {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

## 🐛 Troubleshooting

### Issue: Module not found
**Solution**: Install requirements again
```bash
pip install -r requirements.txt
```

### Issue: MySQL connection error
**Solution**: 
- Check if MySQL server is running
- Verify credentials in `app.py`
- Ensure database exists: `CREATE DATABASE career_recommendation_db;`

### Issue: Model file not found
**Solution**: Train the model first
```bash
python train_model.py
```

### Issue: Port already in use
**Solution**: Change port in `app.py`:
```python
app.run(debug=True, port=5001)
```

## 📈 Model Performance

- **Algorithm**: Random Forest Classifier
- **Accuracy**: ~68% (with 13 career paths)
- **Features**: 10 (4 academic + 6 interests)
- **Training Samples**: 140
- **Test Split**: 80/20

## 🌟 Key Highlights

✅ Professional animated UI with glassmorphism design  
✅ Fully responsive - works on all devices  
✅ Real-time career prediction with ML  
✅ Comprehensive admin dashboard  
✅ Detailed career roadmaps with courses  
✅ Secure authentication system  
✅ MySQL database integration  
✅ 68% prediction accuracy with 13 career paths  

## 📝 Future Enhancements

- [ ] Email notifications for students
- [ ] PDF report generation
- [ ] More career paths (Quantum Computing, Bioinformatics, etc.)
- [ ] Integration with job portals
- [ ] Student progress tracking
- [ ] Career change recommendations
- [ ] Industry mentor connections

## 👨‍💻 Developer Notes

- The system uses session-based authentication
- Default admin credentials should be changed in production
- Add `app.secret_key` in production (currently using default)
- Enable HTTPS for production deployment
- Consider using environment variables for sensitive data

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Verify all dependencies are installed
3. Ensure MySQL is properly configured
4. Check console for error messages

## 📄 License

This project is created for educational purposes.

---

**Made with ❤️ using Flask, Bootstrap & Machine Learning**

🚀 **Start discovering your perfect career path today!**