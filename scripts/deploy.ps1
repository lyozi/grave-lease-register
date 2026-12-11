# Builds the website and the API, and puts them on Azure. Needs the Azure CLI, logged in (az login).
# The Azure resources were made once by hand: see docs/telepites.md.
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$out = Join-Path $root 'publish'
$zip = Join-Path $root 'publish.zip'

function Invoke-Step($command) {
    & $command
    if ($LASTEXITCODE -ne 0) { throw "Failed: $command" }
}

Invoke-Step { npm ci --prefix "$root/web" }
Invoke-Step { npm run build --prefix "$root/web" }
Invoke-Step { dotnet test "$root" }

Remove-Item $out, $zip -Recurse -Force -ErrorAction SilentlyContinue
Invoke-Step { dotnet publish "$root/src/GraveLeases.Api" -c Release -o $out }
# Windows PowerShell's Compress-Archive writes folders with \, which Linux reads as part of a file name.
# So does .NET's ZipFile there. Windows' own tar writes them with /.
Invoke-Step { & "$env:SystemRoot\System32\tar.exe" -a -c -f $zip -C $out . }

Invoke-Step { az webapp deploy -g grave-lease-rg -n grave-lease-register --src-path $zip --type zip }
Remove-Item $out, $zip -Recurse -Force
Write-Host 'Deployed: https://grave-lease-register.azurewebsites.net'
