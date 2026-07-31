@echo off
echo ========================================
echo   Online Shopping Management System
echo ========================================

REM Find MySQL connector JAR in lib folder
set JAR=
for %%f in (..\lib\mysql-connector-j*.jar) do set JAR=%%f

if "%JAR%"=="" (
    echo ERROR: MySQL JDBC driver not found in lib\ folder!
    pause
    exit /b 1
)

if not exist bin\Main.class (
    echo Classes not compiled. Running compile.bat first...
    call compile.bat
)

cd /d "%~dp0\backend"
java -cp "bin;%JAR%" Main
