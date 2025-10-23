// Admin Dashboard Logic - Pure JavaScript

// Check if admin is logged in
function checkAdminAuth() {
    const adminLogged = localStorage.getItem('adminLoggedIn');
    if (!adminLogged) {
        window.location.href = 'index_standalone.html';
    }
}

// Initialize dashboard
function initDashboard() {
    checkAdminAuth();
    loadDashboardStats();
    loadRecentAssessments();
    loadCareerChart();
    loadTopCareers();
    showSection('dashboard');
}

// Toggle sidebar for mobile
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('show');
}

// Show section
function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.style.display = 'none';
    });

    // Remove active class from all sidebar items
    document.querySelectorAll('.sidebar-item').forEach(item => {
        item.classList.remove('active');
    });

    // Show selected section
    document.getElementById(sectionName + 'Section').style.display = 'block';

    // Add active class to clicked item
    event.target.closest('.sidebar-item').classList.add('active');

    // Load section-specific data
    switch(sectionName) {
        case 'students':
            loadStudents();
            break;
        case 'assessments':
            loadAssessments();
            break;
        case 'analytics':
            loadAnalytics();
            break;
        case 'careers':
            loadCareerPaths();
            break;
    }

    // Close sidebar on mobile after selection
    if (window.innerWidth <= 768) {
        toggleSidebar();
    }
}

// Load dashboard stats
function loadDashboardStats() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const history = JSON.parse(localStorage.getItem('assessmentHistory') || '[]');

    // Total students
    document.getElementById('totalStudents').textContent = users.length;

    // Total assessments
    document.getElementById('totalAssessments').textContent = history.length;

    // Average confidence
    if (history.length > 0) {
        const avgConf = history.reduce((sum, item) => sum + item.result.confidence, 0) / history.length;
        document.getElementById('avgConfidence').textContent = avgConf.toFixed(1) + '%';
    }
}

// Load recent assessments
function loadRecentAssessments() {
    const history = JSON.parse(localStorage.getItem('assessmentHistory') || '[]');
    const tbody = document.getElementById('recentAssessmentsBody');

    if (history.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="text-center text-white-50">No assessments yet</td></tr>';
        return;
    }

    // Get last 5 assessments
    const recent = history.slice(-5).reverse();

    tbody.innerHTML = recent.map(item => `
        <tr>
            <td>${item.user}</td>
            <td>
                <span class="badge bg-success badge-custom">${item.result.career}</span>
            </td>
            <td>
                <div class="progress">
                    <div class="progress-bar" style="width: ${item.result.confidence}%"></div>
                </div>
                <small class="text-white-50">${item.result.confidence.toFixed(1)}%</small>
            </td>
            <td>${new Date(item.timestamp).toLocaleDateString()}</td>
        </tr>
    `).join('');
}

// Load career distribution chart
let careerChart = null;
function loadCareerChart() {
    const history = JSON.parse(localStorage.getItem('assessmentHistory') || '[]');
    
    if (history.length === 0) return;

    // Count careers
    const careerCounts = {};
    history.forEach(item => {
        const career = item.result.career;
        careerCounts[career] = (careerCounts[career] || 0) + 1;
    });

    const ctx = document.getElementById('careerChart').getContext('2d');

    if (careerChart) {
        careerChart.destroy();
    }

    const colors = [
        'rgba(102, 126, 234, 0.8)',
        'rgba(118, 75, 162, 0.8)',
        'rgba(236, 72, 153, 0.8)',
        'rgba(59, 130, 246, 0.8)',
        'rgba(16, 185, 129, 0.8)',
        'rgba(251, 191, 36, 0.8)',
        'rgba(239, 68, 68, 0.8)'
    ];

    careerChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: Object.keys(careerCounts),
            datasets: [{
                label: 'Number of Students',
                data: Object.values(careerCounts),
                backgroundColor: colors,
                borderColor: colors.map(c => c.replace('0.8', '1')),
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#667eea',
                    borderWidth: 1
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: '#fff',
                        stepSize: 1
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    }
                },
                x: {
                    ticks: {
                        color: '#fff',
                        maxRotation: 45,
                        minRotation: 45
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    }
                }
            }
        }
    });
}

// Load top careers
function loadTopCareers() {
    const history = JSON.parse(localStorage.getItem('assessmentHistory') || '[]');
    const container = document.getElementById('topCareersList');

    if (history.length === 0) {
        container.innerHTML = '<p class="text-white-50">No data available</p>';
        return;
    }

    // Count careers
    const careerCounts = {};
    history.forEach(item => {
        const career = item.result.career;
        careerCounts[career] = (careerCounts[career] || 0) + 1;
    });

    // Sort by count
    const sorted = Object.entries(careerCounts)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 5);

    const maxCount = sorted[0][1];

    container.innerHTML = sorted.map(([career, count], index) => `
        <div class="mb-3">
            <div class="d-flex justify-content-between align-items-center mb-1">
                <span class="text-white">
                    <i class="fas fa-medal me-2 ${index === 0 ? 'text-warning' : index === 1 ? 'text-secondary' : 'text-danger'}"></i>
                    ${career}
                </span>
                <span class="badge bg-primary badge-custom">${count}</span>
            </div>
            <div class="progress">
                <div class="progress-bar" style="width: ${(count / maxCount * 100)}%"></div>
            </div>
        </div>
    `).join('');
}

// Load students
function loadStudents() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const tbody = document.getElementById('studentsTableBody');

    if (users.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center text-white-50">No students registered</td></tr>';
        return;
    }

    tbody.innerHTML = users.map((user, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${new Date(user.createdAt).toLocaleDateString()}</td>
            <td><span class="badge bg-success badge-custom">Active</span></td>
        </tr>
    `).join('');
}

// Filter students
function filterStudents() {
    const searchTerm = document.getElementById('studentSearch').value.toLowerCase();
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const filtered = users.filter(user => 
        user.name.toLowerCase().includes(searchTerm) ||
        user.email.toLowerCase().includes(searchTerm)
    );

    const tbody = document.getElementById('studentsTableBody');
    
    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center text-white-50">No students found</td></tr>';
        return;
    }

    tbody.innerHTML = filtered.map((user, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${new Date(user.createdAt).toLocaleDateString()}</td>
            <td><span class="badge bg-success badge-custom">Active</span></td>
        </tr>
    `).join('');
}

// Load assessments
function loadAssessments() {
    const history = JSON.parse(localStorage.getItem('assessmentHistory') || '[]');
    const tbody = document.getElementById('assessmentsTableBody');

    if (history.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center text-white-50">No assessments yet</td></tr>';
        return;
    }

    tbody.innerHTML = history.map(item => `
        <tr>
            <td>${item.user}</td>
            <td>${item.data.math}</td>
            <td>${item.data.science}</td>
            <td>${item.data.programming}</td>
            <td>${item.data.networking}</td>
            <td><span class="badge bg-success badge-custom">${item.result.career}</span></td>
            <td>
                <div class="progress">
                    <div class="progress-bar" style="width: ${item.result.confidence}%"></div>
                </div>
                <small class="text-white-50">${item.result.confidence.toFixed(1)}%</small>
            </td>
            <td>${new Date(item.timestamp).toLocaleDateString()}</td>
        </tr>
    `).join('');
}

// Filter assessments
function filterAssessments() {
    const searchTerm = document.getElementById('assessmentSearch').value.toLowerCase();
    const history = JSON.parse(localStorage.getItem('assessmentHistory') || '[]');
    const filtered = history.filter(item => 
        item.user.toLowerCase().includes(searchTerm) ||
        item.result.career.toLowerCase().includes(searchTerm)
    );

    const tbody = document.getElementById('assessmentsTableBody');
    
    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center text-white-50">No assessments found</td></tr>';
        return;
    }

    tbody.innerHTML = filtered.map(item => `
        <tr>
            <td>${item.user}</td>
            <td>${item.data.math}</td>
            <td>${item.data.science}</td>
            <td>${item.data.programming}</td>
            <td>${item.data.networking}</td>
            <td><span class="badge bg-success badge-custom">${item.result.career}</span></td>
            <td>
                <div class="progress">
                    <div class="progress-bar" style="width: ${item.result.confidence}%"></div>
                </div>
                <small class="text-white-50">${item.result.confidence.toFixed(1)}%</small>
            </td>
            <td>${new Date(item.timestamp).toLocaleDateString()}</td>
        </tr>
    `).join('');
}

// Load analytics
function loadAnalytics() {
    loadSubjectChart();
    loadPersonalityChart();
}

// Subject performance chart
let subjectChart = null;
function loadSubjectChart() {
    const history = JSON.parse(localStorage.getItem('assessmentHistory') || '[]');
    
    if (history.length === 0) return;

    const subjects = {
        math: 0,
        science: 0,
        programming: 0,
        networking: 0
    };

    history.forEach(item => {
        subjects.math += item.data.math;
        subjects.science += item.data.science;
        subjects.programming += item.data.programming;
        subjects.networking += item.data.networking;
    });

    const count = history.length;
    Object.keys(subjects).forEach(key => {
        subjects[key] = (subjects[key] / count).toFixed(1);
    });

    const ctx = document.getElementById('subjectChart').getContext('2d');

    if (subjectChart) {
        subjectChart.destroy();
    }

    subjectChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Math', 'Science', 'Programming', 'Networking'],
            datasets: [{
                label: 'Average Score',
                data: Object.values(subjects),
                backgroundColor: 'rgba(102, 126, 234, 0.2)',
                borderColor: 'rgba(102, 126, 234, 1)',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        color: '#fff'
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    pointLabels: {
                        color: '#fff'
                    }
                }
            },
            plugins: {
                legend: {
                    labels: {
                        color: '#fff'
                    }
                }
            }
        }
    });
}

// Personality distribution chart
let personalityChart = null;
function loadPersonalityChart() {
    const history = JSON.parse(localStorage.getItem('assessmentHistory') || '[]');
    
    if (history.length === 0) return;

    const personalities = {};
    history.forEach(item => {
        const p = item.data.personality;
        personalities[p] = (personalities[p] || 0) + 1;
    });

    const ctx = document.getElementById('personalityChart').getContext('2d');

    if (personalityChart) {
        personalityChart.destroy();
    }

    personalityChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: Object.keys(personalities),
            datasets: [{
                data: Object.values(personalities),
                backgroundColor: [
                    'rgba(102, 126, 234, 0.8)',
                    'rgba(118, 75, 162, 0.8)',
                    'rgba(236, 72, 153, 0.8)',
                    'rgba(59, 130, 246, 0.8)',
                    'rgba(16, 185, 129, 0.8)'
                ],
                borderWidth: 2,
                borderColor: '#0a0e27'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#fff'
                    }
                }
            }
        }
    });
}

// Load career paths
function loadCareerPaths() {
    const careers = [
        { name: 'AI/ML Engineer', icon: 'fa-robot', color: '#667eea', growth: '40%' },
        { name: 'Web Developer', icon: 'fa-code', color: '#764ba2', growth: '23%' },
        { name: 'Data Scientist', icon: 'fa-database', color: '#ec4899', growth: '31%' },
        { name: 'Cyber Security Specialist', icon: 'fa-shield-alt', color: '#3b82f6', growth: '33%' },
        { name: 'Network Engineer', icon: 'fa-network-wired', color: '#10b981', growth: '19%' },
        { name: 'Mobile App Developer', icon: 'fa-mobile-alt', color: '#fbcf24', growth: '24%' },
        { name: 'Cloud Engineer', icon: 'fa-cloud', color: '#ef4444', growth: '38%' }
    ];

    const grid = document.getElementById('careerPathsGrid');
    
    grid.innerHTML = careers.map(career => `
        <div class="col-md-6 col-lg-4">
            <div class="stat-card">
                <div class="stat-icon">
                    <i class="fas ${career.icon}"></i>
                </div>
                <h5 class="text-white mt-3">${career.name}</h5>
                <div class="d-flex justify-content-between align-items-center mt-3">
                    <span class="text-white-50">Growth Rate:</span>
                    <span class="badge bg-success badge-custom">${career.growth} annually</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Export data
function exportData() {
    const data = {
        users: JSON.parse(localStorage.getItem('users') || '[]'),
        assessments: JSON.parse(localStorage.getItem('assessmentHistory') || '[]'),
        exportDate: new Date().toISOString()
    };

    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `career-system-export-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
    alert('Data exported successfully!');
}

// Confirm clear data
function confirmClearData() {
    if (confirm('Are you sure you want to clear ALL data? This action cannot be undone!')) {
        if (confirm('This will delete all students and assessments. Are you REALLY sure?')) {
            localStorage.removeItem('users');
            localStorage.removeItem('assessmentHistory');
            alert('All data has been cleared!');
            location.reload();
        }
    }
}

// Logout
function logout() {
    localStorage.removeItem('adminLoggedIn');
    window.location.href = 'index_standalone.html';
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initDashboard);

// Handle window resize
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        document.getElementById('sidebar').classList.remove('show');
    }
});
