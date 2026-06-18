Write-Host "=== Warehouse DB delete from LocalDB ==="

# 1) Start LocalDB (if not already running)
Write-Host "Starting LocalDB..."
sqllocaldb start

# 2) Check if the database exists
Write-Host "Checking database..."
$dbExists = sqlcmd -S "(localdb)\MSSQLLocalDB" -Q "SELECT name FROM sys.databases WHERE name='WarehouseDb';" | Select-String "WarehouseDb"

if (-not $dbExists) {
    Write-Host "Warehouse DB does not exist. Nothing to delete."
    # Keep the console window open for interactive runs
    try {
        Read-Host -Prompt 'Press Enter to exit'
    } catch {
        # ignore if input is not available
    }
    exit
}

Write-Host "Warehouse DB exists, preparing for deletion..."

# 3) Disconnect connections and delete the database
Write-Host "Disconnecting connections and deleting database..."
sqlcmd -S "(localdb)\MSSQLLocalDB" -Q "
ALTER DATABASE [WarehouseDb] SET SINGLE_USER WITH ROLLBACK IMMEDIATE;
DROP DATABASE [WarehouseDb];
"

Write-Host "Warehouse DB successfully deleted!"

# 4) MDF/LDF files deletion (if any remain)
$instancePath = "$env:LOCALAPPDATA\Microsoft\Microsoft SQL Server Local DB\Instances\MSSQLLocalDB"
$mdf = Join-Path $instancePath "WarehouseDb.mdf"
$ldf = Join-Path $instancePath "WarehouseDb_log.ldf"

if (Test-Path $mdf) {
    Write-Host "Deleting MDF file..."
    Remove-Item $mdf -Force
}

if (Test-Path $ldf) {
    Write-Host "Deleting LDF file..."
    Remove-Item $ldf -Force
}

Write-Host "=== Deletion complete ==="

# Keep the console window open for interactive runs
try {
    Read-Host -Prompt 'Press Enter to exit'
} catch {
    # ignore if input is not available
}