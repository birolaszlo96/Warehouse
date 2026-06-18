Write-Host "=== Starting development environment ==="

# 1) Start LocalDB
Write-Host "Starting LocalDB..."
sqllocaldb start

# 2) Check and install dotnet-ef tool
Write-Host "Checking dotnet-ef..."
$efInstalled = dotnet tool list -g | Select-String "dotnet-ef"

if (-not $efInstalled) {
    Write-Host "dotnet-ef is not installed. Installing..."
    dotnet tool install --global dotnet-ef
} else {
    Write-Host "dotnet-ef is already installed."
}

# 3) Run migrations
Write-Host "Checking database..."
$dbExists = sqlcmd -S "(localdb)\MSSQLLocalDB" -Q "SELECT name FROM sys.databases WHERE name='WarehouseDb';" | Select-String "WarehouseDb"

if ($dbExists) {
    Write-Host "Warehouse DB already exists, migrations skipped."
} else {
    Write-Host "Warehouse DB does not exist, running migrations..."
    dotnet ef database update --project src/Infrastructure --startup-project src/Api
}

# 4) Start backend in a separate window
Write-Host "Starting backend..."
Start-Process powershell -ArgumentList "cd src/Api; dotnet run"

# 5) Install frontend dependencies
Write-Host "Installing frontend dependencies..."
cd src/Frontend
npm install

# 6) Start Angular dev server in a separate window
Write-Host "Starting frontend..."
Start-Process powershell -ArgumentList "ng serve --open"

Write-Host "=== Everything is started! ==="

# Keep the console window open for interactive runs
try {
    Read-Host -Prompt 'Press Enter to exit'
} catch {
    # ignore if input is not available
}