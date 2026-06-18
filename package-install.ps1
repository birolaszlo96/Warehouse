Write-Host "=== Installing prerequisites ==="

# Check Winget
if (-not (Get-Command winget -ErrorAction SilentlyContinue)) {
    Write-Error "Winget is not installed."
    exit 1
}

# .NET 10 SDK
Write-Host "Installing .NET 10 SDK..."
winget install --id Microsoft.DotNet.SDK.10 --accept-package-agreements --accept-source-agreements

# Node.js LTS
Write-Host "Installing Node.js LTS..."
winget install --id OpenJS.NodeJS.LTS --accept-package-agreements --accept-source-agreements

# sqlcmd
Write-Host "Installing sqlcmd..."
winget install --id Microsoft.Sqlcmd --accept-package-agreements --accept-source-agreements

Write-Host ""
Write-Host "=== Verification ==="

Write-Host "`n.NET SDKs:"
dotnet --list-sdks

Write-Host "`nNode:"
node -v

Write-Host "`nNPM:"
npm -v

Write-Host "`nSQLCMD:"
sqlcmd -?

Write-Host "`nLocalDB:"
if (Get-Command sqllocaldb -ErrorAction SilentlyContinue) {
    sqllocaldb info
}
else {
    Write-Warning "LocalDB is not installed. Install SQL Server LocalDB manually."
}

Write-Host ""
Write-Host "=== Installation finished ==="
# Keep the console window open for interactive runs
try {
    Read-Host -Prompt 'Press Enter to exit'
} catch {
    # ignore if input is not available
}