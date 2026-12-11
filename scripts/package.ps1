# Makes the Moodle package in submission/: the full source as a ZIP, without binaries or node_modules,
# plus the software and AI-use documentation as separate files.
# Only committed files go in, so commit first. Usage: scripts\package.ps1 [version, default: the current commit]
param([string]$Version = (git describe --tags --always))
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$out = Join-Path $root 'submission'

if (git -C $root status --porcelain) { throw 'Commit or discard your changes first: only committed files are packaged.' }

Remove-Item $out -Recurse -Force -ErrorAction SilentlyContinue
New-Item -ItemType Directory $out | Out-Null

git -C $root archive --format zip --prefix "grave-lease-register/" -o "$out/grave-lease-register-$Version.zip" HEAD
if ($LASTEXITCODE -ne 0) { throw 'git archive failed' }

foreach ($file in 'README.md', 'docs/specifikacio.md', 'docs/teszteles.md', 'docs/mi-hasznalat.md', 'docs/telepites.md') {
    Copy-Item (Join-Path $root $file) $out
}
Get-ChildItem $out | Format-Table Name, Length
