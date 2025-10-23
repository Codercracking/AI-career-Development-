@echo off
echo ====================================
echo AI Career Recommendation System
echo Setup Script
echo ====================================
echo.

echo [1/5] Checking Python installation...
python --version
if %errorlevel% neq 0 (
    echo ERROR: Python is not installed or not in PATH
    echo Please install Python 3.8 or higher from python.org
    pause
    exit /b 1
)
echo Python found!
echo.

echo [2/5] Installing Python dependencies...
pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)
echo Dependencies installed successfully!
echo.

echo [3/5] Creating directories...
if not exist "models" mkdir models
if not exist "data" (
    echo ERROR: data directory not found!
    pause
    exit /b 1
)
echo Directories ready!
echo.

echo [4/5] Training Machine Learning Model...
python train_model.py
if %errorlevel% neq 0 (
    echo ERROR: Failed to train model
    pause
    exit /b 1
)
echo Model trained successfully!
echo.

echo [5/5] Setup complete!
echo.
echo ====================================
echo IMPORTANT: Next Steps
echo ====================================
echo 1. Install and start MySQL server
echo 2. Run database_setup.sql to create database:
echo    mysql -u root -p ^< database_setup.sql
echo 3. Update MySQL credentials in app.py if needed
echo 4. Run the application:
echo    python app.py
echo 5. Open browser and visit:
echo    http://127.0.0.1:5000
echo.
echo Default Admin Login:
echo Username: admin
echo Password: admin123
echo ====================================
echo.

pause
