@echo off
setlocal
REM ---------------------------------------------------------------
REM Double-click this file from inside the new "portfolio" folder.
REM It clones your GitHub repo to D:\site, swaps in the new files
REM (without node_modules), commits, and pushes.
REM ---------------------------------------------------------------
set "SRC=%~dp0"
set "DEST=D:\site"
set "REPO=https://github.com/kishore081001-bit/kishore081001-bit.github.io.git"

git --version >nul 2>&1
if errorlevel 1 (
  echo Git was not found. Install it from git-scm.com, then run this again.
  pause
  exit /b 1
)

if exist "%DEST%" (
  echo The folder %DEST% already exists.
  echo Rename or delete it, then run this file again.
  pause
  exit /b 1
)

echo.
echo === 1/4 Cloning your repo to %DEST% ===
git clone "%REPO%" "%DEST%"
if errorlevel 1 (
  echo Clone failed. Check your internet / GitHub sign-in and try again.
  pause
  exit /b 1
)

cd /d "%DEST%"

echo.
echo === 2/4 Clearing old files (history stays on GitHub) ===
git rm -r -q .

echo.
echo === 3/4 Copying the new files ===
robocopy "%SRC%." "%DEST%" /E /XD node_modules .next .git /XF update-site.bat /NFL /NDL /NJH /NJS

echo.
echo === 4/4 Committing and pushing ===
git add -A
git status --short
git commit -m "Update content from latest resume (Dec 2026)"
git push
if errorlevel 1 (
  echo.
  echo Push did not finish. Copy the message above and send it to Claude.
  pause
  exit /b 1
)

echo.
echo Done! Open the Actions tab on GitHub; in about 2 minutes your site updates:
echo https://kishore081001-bit.github.io   (press Ctrl+F5 to refresh)
pause
