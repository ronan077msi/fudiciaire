param(
  [Parameter(Mandatory = $true)]
  [ValidateNotNullOrEmpty()]
  [string]$KDriveRoot
)

$ErrorActionPreference = 'Stop'
$source = [IO.Path]::GetFullPath($PSScriptRoot)
$kDrive = [IO.Path]::GetFullPath($KDriveRoot)
if (-not (Test-Path -LiteralPath $kDrive -PathType Container)) {
  throw "Racine kDrive introuvable : $kDrive"
}

$projectFolder = Join-Path $kDrive 'Fiduciaire_Pfister_Projet'
New-Item -ItemType Directory -Force -Path $projectFolder | Out-Null
$stamp = Get-Date -Format 'yyyy-MM-dd_HHmmss'
$snapshotName = "SYNCHRO_$stamp"
$destination = Join-Path $projectFolder $snapshotName
if (Test-Path -LiteralPath $destination) {
  throw "Instantane deja present : $destination"
}
New-Item -ItemType Directory -Path $destination | Out-Null

$excludedDirectories = @('.git', 'node_modules', 'dist', '.agents', '.hallmark', 'donner_site_mere', 'tests-triage') |
  ForEach-Object { Join-Path $source $_ }
$copyArgs = @(
  $source, $destination, '/E', '/COPY:DAT', '/DCOPY:DAT', '/R:2', '/W:2', '/XJ',
  '/XD', $excludedDirectories,
  '/XF', '.env', '.env.*', '*.sqlite', '*.sqlite-*', '*.db', '*.db-wal', '*.db-shm', '*.log', '*.tmp', 'inventaire-genere.csv'
)
& robocopy.exe @copyArgs
$copyCode = $LASTEXITCODE
if ($copyCode -gt 7) {
  throw "La copie kDrive a échoué avec le code Robocopy $copyCode. L’instantané incomplet est : $destination"
}

# Le modèle d’environnement est utile à la reprise et ne contient pas de secret.
$envExample = Join-Path $source '.env.example'
if (Test-Path -LiteralPath $envExample -PathType Leaf) {
  Copy-Item -LiteralPath $envExample -Destination $destination -Force
}

$revision = [string](& git -c "safe.directory=$source" -C $source rev-parse --short HEAD 2>$null)
$revision = $revision.Trim()
if ($revision -notmatch '^[0-9a-f]{7,40}$') { $revision = 'non disponible' }
$manifestPath = Join-Path $destination 'SYNCHRONISATION.md'
@(
  '# Instantane kDrive - Fiduciaire Pfister'
  ''
  "- Copie le : $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss K')"
  "- Poste source : $env:COMPUTERNAME"
  "- Revision Git source : $revision"
  "- Resultat Robocopy : $copyCode (succes)"
  '- Recette distante : a effectuer sur un second ordinateur apres synchronisation complete.'
) | Set-Content -LiteralPath $manifestPath -Encoding UTF8

$pointerPath = Join-Path $projectFolder '_DERNIERE-SYNCHRO.txt'
@(
  "Instantane courant : $snapshotName"
  "Cree le : $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss K')"
  "Revision Git source : $revision"
  'Attendre la fin de synchronisation kDrive avant d''ouvrir cet instantane sur un autre poste.'
) | Set-Content -LiteralPath $pointerPath -Encoding UTF8

$remoteResults = Join-Path $projectFolder 'RECETTES_DISTANTES'
New-Item -ItemType Directory -Force -Path $remoteResults | Out-Null
$remoteGuide = Join-Path $remoteResults '00-LIRE.md'
if (-not (Test-Path -LiteralPath $remoteGuide)) {
  @(
    '# Retours de recette a distance'
    ''
    'Creer un fichier par essai : `RECETTE-AAAA-MM-JJ-POSTE.md`.'
    'Indiquer l instantane teste, le poste/pays, la date, les commandes et parcours, le resultat, les ecarts et les captures utiles.'
    'Utiliser des donnees fictives. Reporter ensuite la preuve dans les checklists et le rapport date du projet.'
  ) | Set-Content -LiteralPath $remoteGuide -Encoding UTF8
}

Write-Output "Instantané créé : $destination"
Write-Output "Pointeur actualisé : $pointerPath"
Write-Output "Code Robocopy : $copyCode"
