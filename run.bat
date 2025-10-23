@echo off
echo ====================================
echo Starting AI Career Recommendation System
echo ====================================
echo.

echo Checking if MySQL is configured...
echo If you haven't setup the database yet, please run setup.bat first
echo.

echo Starting Flask application...
echo.
echo The application will be available at:
echo http://127.0.0.1:5000
echo.
echo Press Ctrl+C to stop the server
echo ====================================
echo.

python app.py

pause
