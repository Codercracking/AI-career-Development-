from flask import Flask, render_template, request, jsonify, session, redirect, url_for
from flask_mysqldb import MySQL
import joblib
import numpy as np
import pandas as pd
from werkzeug.security import generate_password_hash, check_password_hash
import os
import json
from datetime import datetime

app = Flask(__name__)
app.secret_key = 'your_secret_key_here_change_in_production'

# MySQL Configuration
app.config['MYSQL_HOST'] = 'localhost'
app.config['MYSQL_USER'] = 'root'
app.config['MYSQL_PASSWORD'] = ''
app.config['MYSQL_DB'] = 'career_recommendation_db'

mysql = MySQL(app)

# Career roadmap data
CAREER_ROADMAP = {
    'AI/ML Engineer': {
        'skills': ['Python', 'TensorFlow', 'PyTorch', 'Machine Learning', 'Deep Learning', 'Statistics'],
        'courses': [
            {'name': 'Machine Learning by Andrew Ng', 'link': 'https://www.coursera.org/learn/machine-learning'},
            {'name': 'Deep Learning Specialization', 'link': 'https://www.coursera.org/specializations/deep-learning'},
            {'name': 'Python for Data Science', 'link': 'https://www.udemy.com/course/python-for-data-science-and-machine-learning-bootcamp/'}
        ],
        'salary': '₹8-15 LPA (India) | $80k-150k (USA)',
        'job_roles': ['ML Engineer', 'AI Researcher', 'Data Scientist', 'AI Consultant'],
        'future_scope': 'Extremely high demand with AI being integrated into every industry. Growth rate: 40% annually.'
    },
    'Web Developer': {
        'skills': ['HTML', 'CSS', 'JavaScript', 'React/Vue', 'Node.js', 'MongoDB', 'REST APIs'],
        'courses': [
            {'name': 'The Complete Web Developer', 'link': 'https://www.udemy.com/course/the-complete-web-developer-zero-to-mastery/'},
            {'name': 'FreeCodeCamp', 'link': 'https://www.freecodecamp.org/'},
            {'name': 'React - The Complete Guide', 'link': 'https://www.udemy.com/course/react-the-complete-guide-incl-redux/'}
        ],
        'salary': '₹4-8 LPA (India) | $60k-100k (USA)',
        'job_roles': ['Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'UI/UX Developer'],
        'future_scope': 'Constant demand with evolution of web technologies. Growth rate: 23% annually.'
    },
    'Data Scientist': {
        'skills': ['Python', 'R', 'SQL', 'Statistics', 'Data Visualization', 'Machine Learning', 'Big Data'],
        'courses': [
            {'name': 'Data Science Specialization', 'link': 'https://www.coursera.org/specializations/jhu-data-science'},
            {'name': 'Applied Data Science with Python', 'link': 'https://www.coursera.org/specializations/data-science-python'},
            {'name': 'Statistics for Data Science', 'link': 'https://www.udemy.com/course/statistics-for-data-science-and-business-analysis/'}
        ],
        'salary': '₹7-12 LPA (India) | $85k-130k (USA)',
        'job_roles': ['Data Scientist', 'Data Analyst', 'Business Intelligence Analyst', 'Research Scientist'],
        'future_scope': 'High growth with data-driven decision making becoming crucial. Growth rate: 31% annually.'
    },
    'Cyber Security Specialist': {
        'skills': ['Network Security', 'Ethical Hacking', 'Cryptography', 'Penetration Testing', 'Security Protocols'],
        'courses': [
            {'name': 'Cybersecurity Specialization', 'link': 'https://www.coursera.org/specializations/cyber-security'},
            {'name': 'Ethical Hacking Course', 'link': 'https://www.udemy.com/course/learn-ethical-hacking-from-scratch/'},
            {'name': 'CompTIA Security+', 'link': 'https://www.comptia.org/certifications/security'}
        ],
        'salary': '₹6-12 LPA (India) | $75k-130k (USA)',
        'job_roles': ['Security Analyst', 'Penetration Tester', 'Security Consultant', 'CISO'],
        'future_scope': 'Critical need with increasing cyber threats. Growth rate: 33% annually.'
    },
    'Network Engineer': {
        'skills': ['Networking Protocols', 'Cisco', 'Linux', 'Cloud Networks', 'Network Security', 'CCNA'],
        'courses': [
            {'name': 'CCNA Complete Course', 'link': 'https://www.udemy.com/course/ccna-complete-course/'},
            {'name': 'Network+ Certification', 'link': 'https://www.comptia.org/certifications/network'},
            {'name': 'AWS Networking', 'link': 'https://www.coursera.org/learn/aws-networking'}
        ],
        'salary': '₹4-9 LPA (India) | $65k-110k (USA)',
        'job_roles': ['Network Administrator', 'Network Architect', 'Systems Engineer', 'Cloud Network Engineer'],
        'future_scope': 'Steady demand with cloud adoption. Growth rate: 19% annually.'
    },
    'Mobile App Developer': {
        'skills': ['Java/Kotlin', 'Swift', 'React Native', 'Flutter', 'UI/UX Design', 'APIs'],
        'courses': [
            {'name': 'Android Development', 'link': 'https://www.udacity.com/course/android-basics-nanodegree-by-google--nd803'},
            {'name': 'iOS Development', 'link': 'https://www.udacity.com/course/ios-developer-nanodegree--nd003'},
            {'name': 'Flutter & Dart', 'link': 'https://www.udemy.com/course/flutter-bootcamp-with-dart/'}
        ],
        'salary': '₹5-10 LPA (India) | $70k-120k (USA)',
        'job_roles': ['Android Developer', 'iOS Developer', 'Cross-Platform Developer', 'Mobile Architect'],
        'future_scope': 'Growing with mobile-first approach. Growth rate: 24% annually.'
    },
    'Cloud Engineer': {
        'skills': ['AWS/Azure/GCP', 'Docker', 'Kubernetes', 'DevOps', 'Linux', 'Python'],
        'courses': [
            {'name': 'AWS Solutions Architect', 'link': 'https://www.udemy.com/course/aws-certified-solutions-architect-associate/'},
            {'name': 'Azure Fundamentals', 'link': 'https://www.coursera.org/learn/microsoft-azure-fundamentals-az-900-exam-prep'},
            {'name': 'Docker & Kubernetes', 'link': 'https://www.udemy.com/course/docker-and-kubernetes-the-complete-guide/'}
        ],
        'salary': '₹7-14 LPA (India) | $90k-150k (USA)',
        'job_roles': ['Cloud Architect', 'DevOps Engineer', 'Site Reliability Engineer', 'Cloud Consultant'],
        'future_scope': 'Explosive growth with cloud migration. Growth rate: 38% annually.'
    },
    # New career paths
    'DevOps Engineer': {
        'skills': ['Docker', 'Kubernetes', 'CI/CD', 'Linux', 'AWS/Azure', 'Terraform', 'Monitoring'],
        'courses': [
            {'name': 'Docker Mastery', 'link': 'https://www.udemy.com/course/docker-mastery/'},
            {'name': 'Kubernetes for the Absolute Beginners', 'link': 'https://www.udemy.com/course/learn-kubernetes/'},
            {'name': 'DevOps Beginners to Advanced', 'link': 'https://www.udemy.com/course/decodingdevops/'}
        ],
        'salary': '₹8-16 LPA (India) | $95k-160k (USA)',
        'job_roles': ['DevOps Engineer', 'Site Reliability Engineer', 'Platform Engineer', 'Release Manager'],
        'future_scope': 'High demand with cloud-native technologies. Growth rate: 42% annually.'
    },
    'Blockchain Developer': {
        'skills': ['Solidity', 'Smart Contracts', 'Ethereum', 'Web3.js', 'Cryptography', 'Node.js'],
        'courses': [
            {'name': 'Blockchain & Bitcoin Fundamentals', 'link': 'https://www.udemy.com/course/blockchain-and-bitcoin-fundamentals/'},
            {'name': 'Ethereum and Solidity', 'link': 'https://www.udemy.com/course/ethereum-and-solidity-the-complete-developers-guide/'},
            {'name': 'Blockchain Specialization', 'link': 'https://www.coursera.org/specializations/blockchain'}
        ],
        'salary': '₹10-20 LPA (India) | $100k-200k (USA)',
        'job_roles': ['Blockchain Developer', 'Smart Contract Engineer', 'Crypto Developer', 'DApp Developer'],
        'future_scope': 'Emerging field with high potential. Growth rate: 50% annually.'
    },
    'UI/UX Designer': {
        'skills': ['Figma', 'Adobe XD', 'User Research', 'Prototyping', 'Wireframing', 'Psychology'],
        'courses': [
            {'name': 'UI/UX Design Specialization', 'link': 'https://www.coursera.org/specializations/ui-ux-design'},
            {'name': 'Figma UI/UX Design', 'link': 'https://www.udemy.com/course/the-complete-app-design-course-ux-and-ui-design/'},
            {'name': 'Design Thinking', 'link': 'https://www.udemy.com/course/design-thinking-course/'}
        ],
        'salary': '₹5-12 LPA (India) | $70k-130k (USA)',
        'job_roles': ['UI Designer', 'UX Designer', 'Product Designer', 'Interaction Designer'],
        'future_scope': 'Essential for digital products. Growth rate: 25% annually.'
    },
    'Game Developer': {
        'skills': ['C#', 'Unity', 'Unreal Engine', '3D Modeling', 'Game Design', 'Physics'],
        'courses': [
            {'name': 'Complete C# Unity Game Developer', 'link': 'https://www.udemy.com/course/unitycourse/'},
            {'name': 'Unreal Engine C++ Developer', 'link': 'https://www.udemy.com/course/unrealcourse/'},
            {'name': 'Game Design and Development', 'link': 'https://www.coursera.org/specializations/game-development'}
        ],
        'salary': '₹4-10 LPA (India) | $60k-120k (USA)',
        'job_roles': ['Game Developer', 'Game Designer', '3D Artist', 'Level Designer'],
        'future_scope': 'Growing with gaming industry expansion. Growth rate: 28% annually.'
    },
    'IoT Engineer': {
        'skills': ['Embedded Systems', 'Arduino', 'Raspberry Pi', 'Sensors', 'Networking', 'Python/C++'],
        'courses': [
            {'name': 'IoT Specialization', 'link': 'https://www.coursera.org/specializations/iot'},
            {'name': 'Embedded Systems', 'link': 'https://www.udemy.com/course/embedded-systems-getting-started/'},
            {'name': 'Arduino for Beginners', 'link': 'https://www.udemy.com/course/arduino-sbs-17gs/'}
        ],
        'salary': '₹6-14 LPA (India) | $80k-140k (USA)',
        'job_roles': ['IoT Developer', 'Embedded Systems Engineer', 'IoT Solutions Architect', 'Firmware Engineer'],
        'future_scope': 'Expanding with smart devices. Growth rate: 35% annually.'
    },
    'AR/VR Developer': {
        'skills': ['Unity 3D', 'C#', 'ARKit', 'ARCore', 'Blender', '3D Mathematics'],
        'courses': [
            {'name': 'VR and AR Development', 'link': 'https://www.udemy.com/course/vr-and-ar-development/'},
            {'name': 'Unity XR', 'link': 'https://www.udemy.com/course/learn-to-create-unity-ar-and-vr-apps/'},
            {'name': 'AR/VR Specialization', 'link': 'https://www.coursera.org/specializations/ar-vr'}
        ],
        'salary': '₹7-15 LPA (India) | $90k-160k (USA)',
        'job_roles': ['AR Developer', 'VR Developer', '3D Developer', 'XR Engineer'],
        'future_scope': 'Future-focused field. Growth rate: 45% annually.'
    }
}

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/student_portal')
def student_portal():
    if 'user_id' not in session or session.get('user_type') != 'student':
        return redirect(url_for('student_login'))
    return render_template('student_portal.html', username=session.get('username'))

@app.route('/admin_dashboard')
def admin_dashboard():
    if 'user_id' not in session or session.get('user_type') != 'admin':
        return redirect(url_for('admin_login'))
    return render_template('admin_dashboard.html', username=session.get('username'))

@app.route('/student_login', methods=['GET', 'POST'])
def student_login():
    if request.method == 'POST':
        data = request.json
        email = data.get('email')
        password = data.get('password')
        
        cur = mysql.connection.cursor()
        cur.execute("SELECT * FROM students WHERE email = %s", (email,))
        user = cur.fetchone()
        cur.close()
        
        if user and check_password_hash(user[3], password):
            session['user_id'] = user[0]
            session['username'] = user[1]
            session['user_type'] = 'student'
            return jsonify({'success': True, 'message': 'Login successful'})
        return jsonify({'success': False, 'message': 'Invalid credentials'})
    
    return render_template('student_login.html')

@app.route('/student_register', methods=['GET', 'POST'])
def student_register():
    if request.method == 'POST':
        data = request.json
        name = data.get('name')
        email = data.get('email')
        password = generate_password_hash(data.get('password'))
        
        cur = mysql.connection.cursor()
        try:
            cur.execute("INSERT INTO students (name, email, password) VALUES (%s, %s, %s)", 
                       (name, email, password))
            mysql.connection.commit()
            cur.close()
            return jsonify({'success': True, 'message': 'Registration successful'})
        except:
            cur.close()
            return jsonify({'success': False, 'message': 'Email already exists'})
    
    return render_template('student_register.html')

@app.route('/admin_login', methods=['GET', 'POST'])
def admin_login():
    if request.method == 'POST':
        data = request.json
        username = data.get('username')
        password = data.get('password')
        
        cur = mysql.connection.cursor()
        cur.execute("SELECT * FROM admins WHERE username = %s", (username,))
        admin = cur.fetchone()
        cur.close()
        
        if admin and check_password_hash(admin[2], password):
            session['user_id'] = admin[0]
            session['username'] = admin[1]
            session['user_type'] = 'admin'
            return jsonify({'success': True, 'message': 'Login successful'})
        return jsonify({'success': False, 'message': 'Invalid credentials'})
    
    return render_template('admin_login.html')

@app.route('/logout')
def logout():
    session.clear()
    return redirect(url_for('index'))

@app.route('/predict_career', methods=['POST'])
def predict_career():
    if 'user_id' not in session:
        return jsonify({'success': False, 'message': 'Please login first'})
    
    data = request.json
    
    # Save student input to database
    cur = mysql.connection.cursor()
    cur.execute("""INSERT INTO student_inputs 
                   (student_id, math_marks, science_marks, programming_marks, networking_marks,
                    interest_ai, interest_web, interest_design, interest_cyber, interest_mobile,
                    interest_cloud, personality, hobbies, future_goals)
                   VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)""",
                (session['user_id'], data['math'], data['science'], data['programming'], 
                 data['networking'], data['interest_ai'], data['interest_web'], data['interest_design'],
                 data['interest_cyber'], data['interest_mobile'], data['interest_cloud'],
                 data['personality'], data['hobbies'], data['future_goals']))
    mysql.connection.commit()
    
    # Load ML model and make prediction
    try:
        model = joblib.load('models/career_model.pkl')
        preprocessor = joblib.load('models/preprocessor.pkl')
        
        # Prepare input features
        features = np.array([[
            data['math'], data['science'], data['programming'], data['networking'],
            data['interest_ai'], data['interest_web'], data['interest_design'],
            data['interest_cyber'], data['interest_mobile'], data['interest_cloud']
            # Note: The model was trained with 10 features, so we only use the original ones
        ]])
        
        # Get predictions with probabilities
        prediction = model.predict(features)[0]
        probabilities = model.predict_proba(features)[0]
        
        # Get top 3 careers
        top_indices = np.argsort(probabilities)[-3:][::-1]
        top_careers = [(model.classes_[i], probabilities[i]) for i in top_indices]
        
        # Save prediction to database
        cur.execute("""INSERT INTO predictions 
                       (student_id, predicted_career, confidence, top_careers)
                       VALUES (%s, %s, %s, %s)""",
                    (session['user_id'], prediction, float(probabilities.max()), 
                     json.dumps(top_careers)))
        mysql.connection.commit()
        cur.close()
        
        # Get career roadmap
        roadmap = CAREER_ROADMAP.get(prediction, {})
        
        # Determine reason for recommendation
        reasons = []
        if data['math'] >= 80:
            reasons.append("Strong mathematical skills")
        if data['programming'] >= 80:
            reasons.append("Excellent programming aptitude")
        if data['science'] >= 80:
            reasons.append("Strong scientific foundation")
        
        return jsonify({
            'success': True,
            'career': prediction,
            'confidence': float(probabilities.max() * 100),
            'top_careers': [{'name': career, 'probability': float(prob * 100)} 
                           for career, prob in top_careers],
            'roadmap': roadmap,
            'reasons': reasons
        })
        
    except Exception as e:
        cur.close()
        return jsonify({'success': False, 'message': f'Prediction error: {str(e)}'})

@app.route('/get_all_students')
def get_all_students():
    if 'user_id' not in session or session.get('user_type') != 'admin':
        return jsonify({'success': False, 'message': 'Unauthorized'})
    
    cur = mysql.connection.cursor()
    cur.execute("""SELECT s.id, s.name, s.email, p.predicted_career, p.confidence, p.created_at
                   FROM students s
                   LEFT JOIN predictions p ON s.id = p.student_id
                   ORDER BY p.created_at DESC""")
    students = cur.fetchall()
    cur.close()
    
    students_list = []
    for student in students:
        students_list.append({
            'id': student[0],
            'name': student[1],
            'email': student[2],
            'career': student[3] if student[3] else 'Not assessed',
            'confidence': f"{student[4]:.2f}%" if student[4] else 'N/A',
            'date': student[5].strftime('%Y-%m-%d') if student[5] else 'N/A'
        })
    
    return jsonify({'success': True, 'students': students_list})

@app.route('/get_analytics')
def get_analytics():
    if 'user_id' not in session or session.get('user_type') != 'admin':
        return jsonify({'success': False, 'message': 'Unauthorized'})
    
    cur = mysql.connection.cursor()
    
    # Total students
    cur.execute("SELECT COUNT(*) FROM students")
    total_students = cur.fetchone()[0]
    
    # Total assessments
    cur.execute("SELECT COUNT(*) FROM predictions")
    total_assessments = cur.fetchone()[0]
    
    # Career distribution
    cur.execute("""SELECT predicted_career, COUNT(*) as count 
                   FROM predictions 
                   GROUP BY predicted_career""")
    career_dist = cur.fetchall()
    
    cur.close()
    
    return jsonify({
        'success': True,
        'total_students': total_students,
        'total_assessments': total_assessments,
        'career_distribution': [{'career': row[0], 'count': row[1]} for row in career_dist]
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
