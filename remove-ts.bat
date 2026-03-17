@echo off
cd /d "c:\Users\kwesi\Desktop\Code-Pals\src"
for /r %%f in (*.ts *.tsx) do (
    echo Removing: %%f
    del "%%f"
)
echo.
echo TypeScript files removed successfully!
pause
