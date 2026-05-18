@echo off
setlocal
echo Starting Smart Office Assistant (Frontend)...
echo.

cd /d "%~dp0"
echo Project root: %CD%
echo.

where python >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Python is not installed or not in PATH.
    pause
    exit /b 1
)

set "PYTHON_EXE=python"
if exist "%~dp0.venv\Scripts\python.exe" (
    set "PYTHON_EXE=%~dp0.venv\Scripts\python.exe"
)

echo Starting frontend server on http://127.0.0.1:8000 ...
echo Chatbot API: https://rasa-chatbot-production-c53e.up.railway.app
echo.
"%PYTHON_EXE%" -m http.server 8000 --directory "%~dp0Frontend"

pause