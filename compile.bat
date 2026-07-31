@echo off
echo ========================================
echo   Compiling Online Shopping System
echo ========================================

REM Create output directory
if not exist bin mkdir bin

REM Find MySQL connector JAR in lib folder
set JAR=
for %%f in (..\lib\mysql-connector-j*.jar) do set JAR=%%f

if "%JAR%"=="" (
    echo ERROR: MySQL JDBC driver not found!
    echo Please download mysql-connector-j from:
    echo https://dev.mysql.com/downloads/connector/j/
    echo and place it in the lib\ folder.
    pause
    exit /b 1
)

echo Using JDBC driver: %JAR%
echo.

javac -cp ".;%JAR%" -d bin model\*.java database\*.java dao\*.java service\*.java Main.java

if %ERRORLEVEL% EQU 0 (
    echo.
    echo Compilation successful!
    echo Run run.bat to start the application.
) else (
    echo.
    echo Compilation failed. Check errors above.
)

pause
