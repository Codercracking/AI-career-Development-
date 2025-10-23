-- Create Database
CREATE DATABASE IF NOT EXISTS career_recommendation_db;
USE career_recommendation_db;

-- Students Table
CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Admins Table
CREATE TABLE IF NOT EXISTS admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Student Inputs Table
CREATE TABLE IF NOT EXISTS student_inputs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    math_marks INT NOT NULL,
    science_marks INT NOT NULL,
    programming_marks INT NOT NULL,
    networking_marks INT NOT NULL,
    interest_ai BOOLEAN DEFAULT FALSE,
    interest_web BOOLEAN DEFAULT FALSE,
    interest_design BOOLEAN DEFAULT FALSE,
    interest_cyber BOOLEAN DEFAULT FALSE,
    interest_mobile BOOLEAN DEFAULT FALSE,
    interest_cloud BOOLEAN DEFAULT FALSE,
    personality VARCHAR(50),
    hobbies TEXT,
    future_goals TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

-- Predictions Table
CREATE TABLE IF NOT EXISTS predictions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    predicted_career VARCHAR(100) NOT NULL,
    confidence DECIMAL(5,2),
    top_careers JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

-- Insert default admin (username: admin, password: admin123)
INSERT INTO admins (username, password) VALUES 
('admin', 'scrypt:32768:8:1$yXQz9hKjT3vRtGWm$e1b9f6d8a7c3b2e4f5a6d8c7b9e1f2a3d4c5b6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2');
-- Password: admin123

-- Create indexes for better performance
CREATE INDEX idx_student_email ON students(email);
CREATE INDEX idx_student_id_inputs ON student_inputs(student_id);
CREATE INDEX idx_student_id_predictions ON predictions(student_id);
