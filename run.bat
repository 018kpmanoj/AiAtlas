@echo off
echo ============================================================
echo           AiAtlas - GenAI and Agentic AI Features Catalog
echo ============================================================
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies...
    npm install
)

echo.
echo Starting development server...
echo Application will be available at: http://localhost:3000
echo.

npm start

