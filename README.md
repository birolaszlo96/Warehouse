# Warehouse

## Start the application via PowerShell

This repository includes a PowerShell helper script to start the full Warehouse development environment.

### Prerequisites

- Windows PowerShell or PowerShell Core
- .NET SDK installed
- Node.js and npm installed
- SQL Server LocalDB available

### Start the app

From the repository root, run:

```powershell
./start-dev.ps1
```

Or, if using PowerShell Core:

```powershell
pwsh ./start-dev.ps1
```

### What the script does

The `start-dev.ps1` script performs these steps:

1. Starts LocalDB
2. Checks whether `dotnet-ef` is installed globally and installs it if needed
3. Runs Entity Framework database migrations for `src/Infrastructure` with `src/Api` as the startup project
4. Opens the backend in a new PowerShell window and runs `dotnet run` from `src/Api`
5. Installs frontend dependencies in `src/Frontend`
6. Opens the frontend dev server in a new PowerShell window and runs `ng serve --open`

### Notes

- Keep the root PowerShell session open while the script launches the backend and frontend windows.
- If you already have `dotnet-ef` installed, the script will skip the installation step.
- The frontend server opens automatically in your default browser.

### Resetting the database

The repository also includes `db-reset.ps1` for resetting the LocalDB database. It is useful when you want to apply a new migration from a clean state or rebuild the database schema.


Run it from the repository root with:

```powershell
./db-reset.ps1
```

This script:

1. Starts LocalDB if it is not already running
2. Checks whether the `WarehouseDb` database exists
3. If the database exists, it disconnects active connections, drops the database, and deletes any remaining `.mdf` and `.ldf` files

---

For additional repository details, inspect the source folders:

- `src/Api` - backend API project
- `src/Application` - application services and DTOs
- `src/Domain` - domain entities
- `src/Infrastructure` - database context and migrations
- `src/Frontend` - Angular frontend
