// Career Recommendation System - Pure JavaScript
// Uses LocalStorage for data persistence

// Career database with complete roadmaps
const CAREER_DATABASE = {
    'AI/ML Engineer': {
        skills: ['Python', 'TensorFlow', 'PyTorch', 'Machine Learning', 'Deep Learning', 'Statistics'],
        courses: [
            { name: 'Machine Learning by Andrew Ng', link: 'https://www.coursera.org/learn/machine-learning' },
            { name: 'Deep Learning Specialization', link: 'https://www.coursera.org/specializations/deep-learning' },
            { name: 'Python for Data Science', link: 'https://www.udemy.com/course/python-for-data-science-and-machine-learning-bootcamp/' }
        ],
        salary: '₹8-15 LPA (India) | $80k-150k (USA)',
        jobRoles: ['ML Engineer', 'AI Researcher', 'Data Scientist', 'AI Consultant'],
        futureScope: 'Extremely high demand with AI being integrated into every industry. Growth rate: 40% annually.'
    },
    'Web Developer': {
        skills: ['HTML', 'CSS', 'JavaScript', 'React/Vue', 'Node.js', 'MongoDB', 'REST APIs'],
        courses: [
            { name: 'The Complete Web Developer', link: 'https://www.udemy.com/course/the-complete-web-developer-zero-to-mastery/' },
            { name: 'FreeCodeCamp', link: 'https://www.freecodecamp.org/' },
            { name: 'React - The Complete Guide', link: 'https://www.udemy.com/course/react-the-complete-guide-incl-redux/' }
        ],
        salary: '₹4-8 LPA (India) | $60k-100k (USA)',
        jobRoles: ['Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'UI/UX Developer'],
        futureScope: 'Constant demand with evolution of web technologies. Growth rate: 23% annually.'
    },
    'Data Scientist': {
        skills: ['Python', 'R', 'SQL', 'Statistics', 'Data Visualization', 'Machine Learning', 'Big Data'],
        courses: [
            { name: 'Data Science Specialization', link: 'https://www.coursera.org/specializations/jhu-data-science' },
            { name: 'Applied Data Science with Python', link: 'https://www.coursera.org/specializations/data-science-python' },
            { name: 'Statistics for Data Science', link: 'https://www.udemy.com/course/statistics-for-data-science-and-business-analysis/' }
        ],
        salary: '₹7-12 LPA (India) | $85k-130k (USA)',
        jobRoles: ['Data Scientist', 'Data Analyst', 'Business Intelligence Analyst', 'Research Scientist'],
        futureScope: 'High growth with data-driven decision making becoming crucial. Growth rate: 31% annually.'
    },
    'Cyber Security Specialist': {
        skills: ['Network Security', 'Ethical Hacking', 'Cryptography', 'Penetration Testing', 'Security Protocols'],
        courses: [
            { name: 'Cybersecurity Specialization', link: 'https://www.coursera.org/specializations/cyber-security' },
            { name: 'Ethical Hacking Course', link: 'https://www.udemy.com/course/learn-ethical-hacking-from-scratch/' },
            { name: 'CompTIA Security+', link: 'https://www.comptia.org/certifications/security' }
        ],
        salary: '₹6-12 LPA (India) | $75k-130k (USA)',
        jobRoles: ['Security Analyst', 'Penetration Tester', 'Security Consultant', 'CISO'],
        futureScope: 'Critical need with increasing cyber threats. Growth rate: 33% annually.'
    },
    'Network Engineer': {
        skills: ['Networking Protocols', 'Cisco', 'Linux', 'Cloud Networks', 'Network Security', 'CCNA'],
        courses: [
            { name: 'CCNA Complete Course', link: 'https://www.udemy.com/course/ccna-complete-course/' },
            { name: 'Network+ Certification', link: 'https://www.comptia.org/certifications/network' },
            { name: 'AWS Networking', link: 'https://www.coursera.org/learn/aws-networking' }
        ],
        salary: '₹4-9 LPA (India) | $65k-110k (USA)',
        jobRoles: ['Network Administrator', 'Network Architect', 'Systems Engineer', 'Cloud Network Engineer'],
        futureScope: 'Steady demand with cloud adoption. Growth rate: 19% annually.'
    },
    'Mobile App Developer': {
        skills: ['Java/Kotlin', 'Swift', 'React Native', 'Flutter', 'UI/UX Design', 'APIs'],
        courses: [
            { name: 'Android Development', link: 'https://www.udacity.com/course/android-basics-nanodegree-by-google--nd803' },
            { name: 'iOS Development', link: 'https://www.udacity.com/course/ios-developer-nanodegree--nd003' },
            { name: 'Flutter & Dart', link: 'https://www.udemy.com/course/flutter-bootcamp-with-dart/' }
        ],
        salary: '₹5-10 LPA (India) | $70k-120k (USA)',
        jobRoles: ['Android Developer', 'iOS Developer', 'Cross-Platform Developer', 'Mobile Architect'],
        futureScope: 'Growing with mobile-first approach. Growth rate: 24% annually.'
    },
    'Cloud Engineer': {
        skills: ['AWS/Azure/GCP', 'Docker', 'Kubernetes', 'DevOps', 'Linux', 'Python'],
        courses: [
            { name: 'AWS Solutions Architect', link: 'https://www.udemy.com/course/aws-certified-solutions-architect-associate/' },
            { name: 'Azure Fundamentals', link: 'https://www.coursera.org/learn/microsoft-azure-fundamentals-az-900-exam-prep' },
            { name: 'Docker & Kubernetes', link: 'https://www.udemy.com/course/docker-and-kubernetes-the-complete-guide/' }
        ],
        salary: '₹7-14 LPA (India) | $90k-150k (USA)',
        jobRoles: ['Cloud Architect', 'DevOps Engineer', 'Site Reliability Engineer', 'Cloud Consultant'],
        futureScope: 'Explosive growth with cloud migration. Growth rate: 38% annually.'
    },
    // New career paths
    'DevOps Engineer': {
        skills: ['Docker', 'Kubernetes', 'CI/CD', 'Linux', 'AWS/Azure', 'Terraform', 'Monitoring'],
        courses: [
            { name: 'Docker Mastery', link: 'https://www.udemy.com/course/docker-mastery/' },
            { name: 'Kubernetes for the Absolute Beginners', link: 'https://www.udemy.com/course/learn-kubernetes/' },
            { name: 'DevOps Beginners to Advanced', link: 'https://www.udemy.com/course/decodingdevops/' }
        ],
        salary: '₹8-16 LPA (India) | $95k-160k (USA)',
        jobRoles: ['DevOps Engineer', 'Site Reliability Engineer', 'Platform Engineer', 'Release Manager'],
        futureScope: 'High demand with cloud-native technologies. Growth rate: 42% annually.'
    },
    'Blockchain Developer': {
        skills: ['Solidity', 'Smart Contracts', 'Ethereum', 'Web3.js', 'Cryptography', 'Node.js'],
        courses: [
            { name: 'Blockchain & Bitcoin Fundamentals', link: 'https://www.udemy.com/course/blockchain-and-bitcoin-fundamentals/' },
            { name: 'Ethereum and Solidity', link: 'https://www.udemy.com/course/ethereum-and-solidity-the-complete-developers-guide/' },
            { name: 'Blockchain Specialization', link: 'https://www.coursera.org/specializations/blockchain' }
        ],
        salary: '₹10-20 LPA (India) | $100k-200k (USA)',
        jobRoles: ['Blockchain Developer', 'Smart Contract Engineer', 'Crypto Developer', 'DApp Developer'],
        futureScope: 'Emerging field with high potential. Growth rate: 50% annually.'
    },
    'UI/UX Designer': {
        skills: ['Figma', 'Adobe XD', 'User Research', 'Prototyping', 'Wireframing', 'Psychology'],
        courses: [
            { name: 'UI/UX Design Specialization', link: 'https://www.coursera.org/specializations/ui-ux-design' },
            { name: 'Figma UI/UX Design', link: 'https://www.udemy.com/course/the-complete-app-design-course-ux-and-ui-design/' },
            { name: 'Design Thinking', link: 'https://www.udemy.com/course/design-thinking-course/' }
        ],
        salary: '₹5-12 LPA (India) | $70k-130k (USA)',
        jobRoles: ['UI Designer', 'UX Designer', 'Product Designer', 'Interaction Designer'],
        futureScope: 'Essential for digital products. Growth rate: 25% annually.'
    },
    'Game Developer': {
        skills: ['C#', 'Unity', 'Unreal Engine', '3D Modeling', 'Game Design', 'Physics'],
        courses: [
            { name: 'Complete C# Unity Game Developer', link: 'https://www.udemy.com/course/unitycourse/' },
            { name: 'Unreal Engine C++ Developer', link: 'https://www.udemy.com/course/unrealcourse/' },
            { name: 'Game Design and Development', link: 'https://www.coursera.org/specializations/game-development' }
        ],
        salary: '₹4-10 LPA (India) | $60k-120k (USA)',
        jobRoles: ['Game Developer', 'Game Designer', '3D Artist', 'Level Designer'],
        futureScope: 'Growing with gaming industry expansion. Growth rate: 28% annually.'
    },
    'IoT Engineer': {
        skills: ['Embedded Systems', 'Arduino', 'Raspberry Pi', 'Sensors', 'Networking', 'Python/C++'],
        courses: [
            { name: 'IoT Specialization', link: 'https://www.coursera.org/specializations/iot' },
            { name: 'Embedded Systems', link: 'https://www.udemy.com/course/embedded-systems-getting-started/' },
            { name: 'Arduino for Beginners', link: 'https://www.udemy.com/course/arduino-sbs-17gs/' }
        ],
        salary: '₹6-14 LPA (India) | $80k-140k (USA)',
        jobRoles: ['IoT Developer', 'Embedded Systems Engineer', 'IoT Solutions Architect', 'Firmware Engineer'],
        futureScope: 'Expanding with smart devices. Growth rate: 35% annually.'
    },
    'AR/VR Developer': {
        skills: ['Unity 3D', 'C#', 'ARKit', 'ARCore', 'Blender', '3D Mathematics'],
        courses: [
            { name: 'VR and AR Development', link: 'https://www.udemy.com/course/vr-and-ar-development/' },
            { name: 'Unity XR', link: 'https://www.udemy.com/course/learn-to-create-unity-ar-and-vr-apps/' },
            { name: 'AR/VR Specialization', link: 'https://www.coursera.org/specializations/ar-vr' }
        ],
        salary: '₹7-15 LPA (India) | $90k-160k (USA)',
        jobRoles: ['AR Developer', 'VR Developer', '3D Developer', 'XR Engineer'],
        futureScope: 'Future-focused field. Growth rate: 45% annually.'
    }
};

// Page navigation
function showPage(pageName) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageName + 'Page').classList.add('active');
    window.scrollTo(0, 0);
}

// Auth mode toggle
function toggleAuthMode() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const authTitle = document.getElementById('authTitle');
    
    if (loginForm.classList.contains('hidden')) {
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
        authTitle.textContent = 'Login';
    } else {
        loginForm.classList.add('hidden');
        registerForm.classList.remove('hidden');
        authTitle.textContent = 'Register';
    }
}

// Register function
function register() {
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    
    if (!name || !email || !password) {
        alert('Please fill all fields');
        return;
    }
    
    // Check if user already exists
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find(u => u.email === email)) {
        alert('Email already registered!');
        return;
    }
    
    // Add new user
    users.push({ name, email, password, createdAt: new Date().toISOString() });
    localStorage.setItem('users', JSON.stringify(users));
    
    alert('Registration successful! Please login.');
    toggleAuthMode();
}

// Login function
function login() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (!email || !password) {
        alert('Please fill all fields');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        updateAuthUI();
        showPage('home');
        alert('Login successful!');
    } else {
        alert('Invalid credentials!');
    }
}

// Logout function
function logout() {
    localStorage.removeItem('currentUser');
    updateAuthUI();
    showPage('home');
}

// Update auth UI
function updateAuthUI() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const authBtn = document.getElementById('authBtn');
    
    if (currentUser) {
        authBtn.innerHTML = `<i class="fas fa-user me-1"></i>${currentUser.name} | <span onclick="logout()" style="cursor:pointer;">Logout</span>`;
    } else {
        authBtn.innerHTML = '<i class="fas fa-user me-1"></i>Login';
        authBtn.onclick = () => showPage('login');
    }
}

// Check if user is logged in before starting assessment
function checkAuthAndStart() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
        showPage('assessment');
    } else {
        alert('Please login first!');
        showPage('login');
    }
}

// AI Career Recommendation Algorithm
function predictCareer(data) {
    const { math, science, programming, networking, interests, personality } = data;
    
    // Calculate scores for each career
    const scores = {};
    
    // AI/ML Engineer
    scores['AI/ML Engineer'] = 
        (math * 0.25) + 
        (science * 0.2) + 
        (programming * 0.3) + 
        (interests.ai ? 30 : 0) + 
        (personality === 'Analytical' ? 20 : 0);
    
    // Web Developer
    scores['Web Developer'] = 
        (programming * 0.3) + 
        (math * 0.1) + 
        (interests.web ? 30 : 0) + 
        (interests.design ? 25 : 0) + 
        (personality === 'Creative' ? 20 : 0);
    
    // Data Scientist
    scores['Data Scientist'] = 
        (math * 0.3) + 
        (science * 0.25) + 
        (programming * 0.25) + 
        (interests.ai ? 25 : 0) + 
        (personality === 'Analytical' ? 20 : 0);
    
    // Cyber Security
    scores['Cyber Security Specialist'] = 
        (networking * 0.35) + 
        (programming * 0.2) + 
        (interests.cyber ? 30 : 0) + 
        (personality === 'Logical' ? 20 : 0);
    
    // Network Engineer
    scores['Network Engineer'] = 
        (networking * 0.4) + 
        (math * 0.15) + 
        (science * 0.15) + 
        (personality === 'Practical' ? 20 : 0);
    
    // Mobile App Developer
    scores['Mobile App Developer'] = 
        (programming * 0.35) + 
        (interests.mobile ? 30 : 0) + 
        (interests.design ? 20 : 0) + 
        (personality === 'Creative' ? 15 : 0);
    
    // Cloud Engineer
    scores['Cloud Engineer'] = 
        (networking * 0.25) + 
        (programming * 0.25) + 
        (interests.cloud ? 30 : 0) + 
        (personality === 'Practical' ? 15 : 0);
    
    // DevOps Engineer
    scores['DevOps Engineer'] = 
        (networking * 0.3) + 
        (programming * 0.3) + 
        (interests.devops ? 35 : 0) + 
        (interests.cloud ? 20 : 0) + 
        (personality === 'Practical' ? 15 : 0);
    
    // Blockchain Developer
    scores['Blockchain Developer'] = 
        (programming * 0.35) + 
        (math * 0.25) + 
        (interests.blockchain ? 40 : 0) + 
        (personality === 'Analytical' ? 20 : 0);
    
    // UI/UX Designer
    scores['UI/UX Designer'] = 
        (interests.design ? 40 : 0) + 
        (interests.web ? 25 : 0) + 
        (personality === 'Creative' ? 30 : 0);
    
    // Game Developer
    scores['Game Developer'] = 
        (programming * 0.3) + 
        (interests.game ? 35 : 0) + 
        (interests.design ? 25 : 0) + 
        (personality === 'Creative' ? 20 : 0);
    
    // IoT Engineer
    scores['IoT Engineer'] = 
        (networking * 0.3) + 
        (programming * 0.3) + 
        (science * 0.2) + 
        (interests.iot ? 35 : 0) + 
        (personality === 'Practical' ? 15 : 0);
    
    // AR/VR Developer
    scores['AR/VR Developer'] = 
        (programming * 0.35) + 
        (math * 0.2) + 
        (interests.arvr ? 40 : 0) + 
        (interests.design ? 20 : 0) + 
        (personality === 'Creative' ? 15 : 0);
    
    // Sort careers by score
    const sortedCareers = Object.entries(scores)
        .sort(([,a], [,b]) => b - a)
        .map(([career, score]) => ({ career, score }));
    
    // Get top 3
    const topCareers = sortedCareers.slice(0, 3);
    
    // Calculate confidence (normalize to 100)
    const maxScore = topCareers[0].score;
    const confidence = Math.min((maxScore / 200) * 100, 95); // Cap at 95%
    
    // Generate reasons
    const reasons = [];
    if (math >= 80) reasons.push('Strong mathematical skills');
    if (programming >= 80) reasons.push('Excellent programming aptitude');
    if (science >= 80) reasons.push('Strong scientific foundation');
    if (networking >= 80) reasons.push('Great networking knowledge');
    
    return {
        career: topCareers[0].career,
        confidence: confidence,
        topCareers: topCareers.map(t => ({
            name: t.career,
            probability: Math.min((t.score / maxScore) * 100, 100)
        })),
        reasons: reasons.length > 0 ? reasons : ['Your interests and skills align well with this career']
    };
}

// Submit assessment
function submitAssessment(event) {
    event.preventDefault();
    
    const data = {
        math: parseInt(document.getElementById('math').value),
        science: parseInt(document.getElementById('science').value),
        programming: parseInt(document.getElementById('programming').value),
        networking: parseInt(document.getElementById('networking').value),
        interests: {
            ai: document.getElementById('interest_ai').checked,
            web: document.getElementById('interest_web').checked,
            design: document.getElementById('interest_design').checked,
            cyber: document.getElementById('interest_cyber').checked,
            mobile: document.getElementById('interest_mobile').checked,
            cloud: document.getElementById('interest_cloud').checked,
            // New interests
            devops: document.getElementById('interest_devops').checked,
            blockchain: document.getElementById('interest_blockchain').checked,
            game: document.getElementById('interest_game').checked,
            iot: document.getElementById('interest_iot').checked,
            arvr: document.getElementById('interest_arvr').checked
        },
        personality: document.getElementById('personality').value
    };
    
    // Get prediction
    const result = predictCareer(data);
    
    // Save to history
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const history = JSON.parse(localStorage.getItem('assessmentHistory') || '[]');
    history.push({
        user: currentUser.email,
        data: data,
        result: result,
        timestamp: new Date().toISOString()
    });
    localStorage.setItem('assessmentHistory', JSON.stringify(history));
    
    // Display results
    displayResults(result);
    showPage('results');
}

// Display results
function displayResults(result) {
    const roadmap = CAREER_DATABASE[result.career];
    
    let html = `
        <div class="alert alert-success mb-4">
            <h4 class="alert-heading">
                <i class="fas fa-star me-2"></i>
                Recommended Career: <strong>${result.career}</strong>
            </h4>
            <p class="mb-0">
                <i class="fas fa-chart-line me-2"></i>
                Confidence Score: <strong>${result.confidence.toFixed(1)}%</strong>
            </p>
        </div>

        <div class="row mb-4">
            <div class="col-md-6">
                <h5 class="text-white mb-3">
                    <i class="fas fa-lightbulb me-2 gradient-text"></i>
                    Why This Career?
                </h5>
                <ul class="text-white-50">
                    ${result.reasons.map(reason => `<li>${reason}</li>`).join('')}
                    <li>Your interests align perfectly with this career path</li>
                </ul>
            </div>
            <div class="col-md-6">
                <h5 class="text-white mb-3">
                    <i class="fas fa-list-alt me-2 gradient-text"></i>
                    Top 3 Career Options
                </h5>
                ${result.topCareers.map((career, index) => `
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <span class="text-white">${index + 1}. ${career.name}</span>
                        <div class="progress" style="width: 40%; height: 20px;">
                            <div class="progress-bar" role="progressbar" style="width: ${career.probability}%">
                                ${career.probability.toFixed(0)}%
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>

        <hr class="text-white-50 my-4">

        <h4 class="text-white mb-4">
            <i class="fas fa-road me-2 gradient-text"></i>
            Career Roadmap: ${result.career}
        </h4>

        <div class="row g-4">
            <div class="col-md-6">
                <div class="result-card">
                    <h5 class="text-white mb-3">
                        <i class="fas fa-tools me-2"></i>Required Skills
                    </h5>
                    <div class="d-flex flex-wrap gap-2">
                        ${roadmap.skills.map(skill => 
                            `<span class="badge bg-primary">${skill}</span>`
                        ).join('')}
                    </div>
                </div>
            </div>

            <div class="col-md-6">
                <div class="result-card">
                    <h5 class="text-white mb-3">
                        <i class="fas fa-briefcase me-2"></i>Job Roles
                    </h5>
                    <ul class="text-white-50 mb-0">
                        ${roadmap.jobRoles.map(role => `<li>${role}</li>`).join('')}
                    </ul>
                </div>
            </div>

            <div class="col-md-12">
                <div class="result-card">
                    <h5 class="text-white mb-3">
                        <i class="fas fa-graduation-cap me-2"></i>Recommended Courses
                    </h5>
                    <div class="row g-3">
                        ${roadmap.courses.map(course => `
                            <div class="col-md-4">
                                <div class="card bg-dark border-primary h-100">
                                    <div class="card-body">
                                        <h6 class="text-white mb-2">${course.name}</h6>
                                        <a href="${course.link}" target="_blank" 
                                           class="btn btn-sm btn-outline-primary">
                                            <i class="fas fa-external-link-alt me-1"></i>
                                            View Course
                                        </a>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>

            <div class="col-md-6">
                <div class="result-card">
                    <h5 class="text-white mb-3">
                        <i class="fas fa-dollar-sign me-2"></i>Average Salary
                    </h5>
                    <p class="text-white-50 mb-0">${roadmap.salary}</p>
                </div>
            </div>

            <div class="col-md-6">
                <div class="result-card">
                    <h5 class="text-white mb-3">
                        <i class="fas fa-rocket me-2"></i>Future Scope
                    </h5>
                    <p class="text-white-50 mb-0">${roadmap.futureScope}</p>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('resultsContent').innerHTML = html;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateAuthUI();
});

// Admin login functions
function showAdminLogin() {
    showPage('adminLogin');
}

function adminLogin() {
    const username = document.getElementById('adminUsername').value;
    const password = document.getElementById('adminPassword').value;
    
    // Simple admin auth (in production, use proper authentication)
    if (username === 'admin' && password === 'admin123') {
        localStorage.setItem('adminLoggedIn', 'true');
        window.location.href = 'admin-dashboard.html';
    } else {
        alert('Invalid admin credentials!');
    }
}
