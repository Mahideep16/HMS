# CareSphere HMS — Windows PowerShell Setup Guide

## 1. Environment Verification in PowerShell

Run the following checks to confirm local tooling:
```powershell
# Check Node and npm
node.exe --version
npm.cmd --version

# Check Python
python.exe --version

# Check PostgreSQL service
Get-Service -Name postgresql*
```

## 2. Managing PowerShell Execution Policy
If script execution is blocked on Windows:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

## 3. Running Frontend with Bundled Node
In environments where Node is hosted via custom runtimes (e.g. `agy-node.cmd`):
```powershell
cd C:\Users\pc\.gemini\antigravity\scratch\caresphere-hms
& "C:\Users\pc\AppData\Roaming\Antigravity\bin\agy-node.cmd" "node_modules\next\dist\bin\next" dev
```

Production build verification:
```powershell
& "C:\Users\pc\AppData\Roaming\Antigravity\bin\agy-node.cmd" "node_modules\next\dist\bin\next" build
```
