@echo off
chcp 65001 >nul
echo ======================================
echo  Organic Discovery Lab 部署脚本
echo ======================================
echo.

cd /d "%~dp0"
echo [1/5] 初始化 Git...
if not exist ".git" (
    git init
    git config user.email "deploy@organic-discovery.local"
    git config user.name "Organic Discovery Lab"
) else (
    echo Git 已初始化，跳过。
)
echo.

echo [2/5] 暂存文件...
git add .
echo.

echo [3/5] 提交代码...
git commit -m "Initial deploy"
echo.

echo [4/5] 创建 GitHub 仓库（请在浏览器中完成登录）...
start https://github.com/new
echo.
echo 请在浏览器中：
echo   1. 登录 GitHub
echo   2. 创建一个新仓库，名字比如 organic-discovery-lab
echo   3. 不要勾选任何选项，直接点 Create repository
echo   4. 复制仓库页面上的 "push an existing repository" 命令
echo   5. 回到这里，把命令粘贴到命令行回车
echo.
pause

echo.
echo [5/5] 连接 Vercel...
echo 请在浏览器中打开 https://vercel.com/new
echo   1. 导入刚创建的 GitHub 仓库
echo   2. Framework Preset 选择 Vite
echo   3. Root Directory 保持默认
echo   4. 点击 Deploy
echo.
pause
