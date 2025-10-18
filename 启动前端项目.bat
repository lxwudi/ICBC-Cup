@echo off
echo ========================================
echo   多智能体金融交易平台 - 前端启动脚本
echo ========================================
echo.

cd /d "%~dp0frontend"

if not exist "node_modules" (
    echo 正在安装依赖包...
    npm install
    if errorlevel 1 (
        echo 依赖安装失败，请检查网络连接
        pause
        exit /b 1
    )
    echo 依赖安装完成！
    echo.
) else (
    echo 依赖包已存在，跳过安装
    echo.
)

echo 启动开发服务器...
echo 应用将在 http://localhost:3000 打开
echo 按 Ctrl+C 停止服务器
echo.

npm run dev

pause