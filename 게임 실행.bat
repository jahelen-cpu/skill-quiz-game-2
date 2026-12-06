@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo 모둠 스킬 퀴즈를 실행합니다. 이 창을 닫으면 게임도 종료됩니다.
if not exist node_modules call npm install
call npm run dev -- --open
pause
