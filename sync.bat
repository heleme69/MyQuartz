@echo off
chcp 65001 >nul
set "ROOT_VAULT=D:\LeHuy\GitHub\MyObsidian"
set "SOURCE=%ROOT_VAULT%\Content"
set "DEST=D:\LeHuy\GitHub\MyQuartz\content"

echo Syncing Obsidian to Quartz (excluding PDFs and draft/backup notes)...
robocopy "%SOURCE%" "%DEST%" /MIR /XF index.md *.pdf *_draft.md *_backup.md *.tmp ~* /XD .obsidian .trash /R:1 /W:1 /NP

if %ERRORLEVEL% GEQ 8 (
    echo Sync encountered an error during folder mirror! Code: %ERRORLEVEL%
    pause
    exit /b %ERRORLEVEL%
)

echo Copying index.md from MyObsidian root...
copy /Y "%ROOT_VAULT%\index.md" "%DEST%\index.md" >nul

echo Done! Now commit and push in GitHub Desktop.
pause