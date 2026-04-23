@echo off
echo ======================================================
echo   SMART EXPENSE TRACKER - MASTER DEPLOYMENT SCRIPT
echo ======================================================
echo.

:: Check for Administrative privileges
net session >nul 2>&1
if %errorLevel% == 0 (
    echo [OK] Running with Administrative privileges.
) else (
    echo [ERROR] This script MUST be run as Administrator.
    echo Please right-click this file and select 'Run as Administrator'.
    pause
    exit /B
)

echo [1/4] Starting Docker Desktop Service...
net start com.docker.service >nul 2>&1
echo [OK] Docker Service attempted. Please ensure Docker Desktop app is open.

echo [2/4] Starting Minikube Cluster...
minikube start --driver=docker
if %errorLevel% neq 0 (
    echo [ERROR] Minikube failed to start. Ensure Docker is running.
    pause
    exit /B
)

echo [3/4] Building Docker Image...
eval $(minikube docker-env)
docker build -t smart-expense-tracker:latest .
echo [OK] Docker Image built inside Minikube environment.

echo [4/4] Deploying to Kubernetes...
kubectl apply -f k8s/
echo [OK] Deployment and Service applied.

echo.
echo ======================================================
echo   DEPLOYMENT COMPLETE!
echo ======================================================
echo.
echo Your app will be available shortly at:
minikube service expense-tracker-service --url
echo.
pause
