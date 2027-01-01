<#
.SYNOPSIS
  Install Addy's Agent Skills for Antigravity on Windows PowerShell.
.DESCRIPTION
  Copies all 26 skills, 5 native subagent personas, 8 reference checklists,
  rules, logo, and MIT attribution files from addyosmani/agent-skills into
  ~/.gemini/config/plugins/agent-skills-antigravity.
.PARAMETER Workspace
  Install into the current workspace (.agents/plugins/agent-skills-antigravity).
.PARAMETER Force
  Overwrite an existing installation directory.
#>
param(
  [switch]$Workspace,
  [switch]$Force
)

$ErrorActionPreference = 'Stop'
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$NodeArgs = @((Join-Path $ScriptDir 'install.mjs'))
if ($Workspace) { $NodeArgs += '--workspace' }
if ($Force) { $NodeArgs += '--force' }

if (Get-Command node -ErrorAction SilentlyContinue) {
  & node @NodeArgs
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
  exit 0
}

# Fallback if Node.js is not installed: copy plugin files directly
$RepoRoot = Resolve-Path (Join-Path $ScriptDir '..')
$Target = if ($Workspace) {
  Join-Path (Get-Location) '.agents\plugins\agent-skills-antigravity'
} else {
  Join-Path $env:USERPROFILE '.gemini\config\plugins\agent-skills-antigravity'
}

if ((Test-Path $Target) -and -not $Force) {
  throw "Destination already exists: $Target. Re-run with -Force to replace it."
}
if (Test-Path $Target) { Remove-Item -Recurse -Force $Target }
New-Item -ItemType Directory -Force -Path $Target | Out-Null

$Items = @(
  'plugin.json', 'README.md', 'CREDITS.md', 'LICENSE', 'NOTICE',
  'assets', 'rules', 'skills', 'agents', 'references', 'docs'
)
foreach ($Item in $Items) {
  Copy-Item (Join-Path $RepoRoot $Item) (Join-Path $Target $Item) -Recurse -Force
}

Write-Host "Installed Addy's Agent Skills for Antigravity to: $Target" -ForegroundColor Green
Write-Host "Credits: Addy Osmani - https://github.com/addyosmani/agent-skills"
