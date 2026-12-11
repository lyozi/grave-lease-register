# Makes the Moodle package in submission/: the full source as a ZIP, without binaries or node_modules,
# plus the software and AI-use documentation as separate files and at the ZIP's top level.
# Only committed files go in, so commit first. Usage: scripts\package.ps1 [version, default: the current commit]
param([string]$Version = (git describe --tags --always))
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$out = Join-Path $root 'submission'

if (git -C $root status --porcelain) { throw 'Commit or discard your changes first: only committed files are packaged.' }

Remove-Item $out -Recurse -Force -ErrorAction SilentlyContinue
New-Item -ItemType Directory $out | Out-Null

$zip = "$out/grave-lease-register-$Version.zip"
git -C $root archive --format zip --prefix "grave-lease-register/" -o $zip HEAD
if ($LASTEXITCODE -ne 0) { throw 'git archive failed' }

# The documents also go beside the ZIP and at its top level, so a reader finds them without opening the source.
$documents = 'docs/specifikacio.md', 'docs/spec.md', 'docs/teszteles.md', 'docs/mi-hasznalat.md', 'docs/telepites.md'
Add-Type -AssemblyName System.IO.Compression.FileSystem
$archive = [System.IO.Compression.ZipFile]::Open($zip, 'Update')
try {
    foreach ($file in $documents) {
        # spec.md is the full specification: give it a name that says so beside specifikacio.md.
        $name = if ($file -eq 'docs/spec.md') { 'specifikacio-teljes.md' } else { Split-Path $file -Leaf }
        [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive, (Join-Path $root $file), $name) | Out-Null
        Copy-Item (Join-Path $root $file) (Join-Path $out $name)
    }
}
finally { $archive.Dispose() }
Copy-Item (Join-Path $root 'README.md') $out
Get-ChildItem $out | Format-Table Name, Length
