$ErrorActionPreference = "Stop"

$Repo = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$Dests = @(
  (Join-Path $env:USERPROFILE ".claude\skills"),
  (Join-Path $env:USERPROFILE ".agents\skills")
)

$SkillDirs = Get-ChildItem -Path (Join-Path $Repo "skills") -Filter "SKILL.md" -Recurse -File |
  Where-Object { $_.FullName -notmatch "\\deprecated\\" -and $_.FullName -notmatch "\\node_modules\\" } |
  ForEach-Object { $_.Directory }

foreach ($Dest in $Dests) {
  if (-not (Test-Path $Dest)) {
    New-Item -ItemType Directory -Path $Dest -Force | Out-Null
  }

  foreach ($Src in $SkillDirs) {
    $Target = Join-Path $Dest $Src.Name
    if (Test-Path $Target) {
      $Item = Get-Item $Target -Force
      if ($Item.Attributes -band [IO.FileAttributes]::ReparsePoint) {
        $Item.Delete()
      } else {
        Remove-Item -Path $Target -Recurse -Force
      }
    }
    New-Item -ItemType Junction -Path $Target -Target $Src.FullName | Out-Null
    Write-Host "linked $($Src.Name) -> $($Src.FullName) ($Dest)"
  }
}
