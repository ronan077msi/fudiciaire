param(
  [Parameter(Mandatory = $true)][string]$Path,
  [Parameter(Mandatory = $true)][ValidateSet('application/pdf', 'image/jpeg', 'image/png', 'image/webp')][string]$Mime,
  [Parameter(Mandatory = $false)][string]$JpegOutputPath
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Runtime.WindowsRuntime
[Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false)

$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime]
$null = [Windows.Data.Pdf.PdfDocument, Windows.Data.Pdf, ContentType = WindowsRuntime]
$null = [Windows.Storage.Streams.InMemoryRandomAccessStream, Windows.Storage, ContentType = WindowsRuntime]
$null = [Windows.Graphics.Imaging.BitmapDecoder, Windows.Graphics.Imaging, ContentType = WindowsRuntime]
$null = [Windows.Graphics.Imaging.BitmapEncoder, Windows.Graphics.Imaging, ContentType = WindowsRuntime]
$null = [Windows.Media.Ocr.OcrEngine, Windows.Media.Ocr, ContentType = WindowsRuntime]
$null = [Windows.Globalization.Language, Windows.Globalization, ContentType = WindowsRuntime]

function Wait-WinRtOperation($Operation, [Type]$ResultType) {
  $method = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
    $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and
    (($null -eq $ResultType) -eq (-not $_.IsGenericMethodDefinition)) -and
    (-not $_.IsGenericMethodDefinition -or $_.GetGenericArguments().Count -eq 1)
  } | Select-Object -First 1
  if (-not $method) { throw 'Windows Runtime asynchronous method is unavailable.' }
  if ($ResultType) { $method = $method.MakeGenericMethod($ResultType) }
  $task = $method.Invoke($null, @($Operation))
  $task.GetAwaiter().GetResult()
}

$engine = [Windows.Media.Ocr.OcrEngine]::TryCreateFromLanguage([Windows.Globalization.Language]::new('fr-FR'))
if (-not $engine) {
  [Console]::Error.WriteLine('Le moteur OCR français Windows n’est pas disponible.')
  exit 2
}

$fullPath = [IO.Path]::GetFullPath($Path)
$file = Wait-WinRtOperation ([Windows.Storage.StorageFile]::GetFileFromPathAsync($fullPath)) ([Windows.Storage.StorageFile])
$pages = [Collections.Generic.List[object]]::new()
$document = $null
$imageStream = $null

try {
  if ($Mime -eq 'application/pdf') {
    $document = Wait-WinRtOperation ([Windows.Data.Pdf.PdfDocument]::LoadFromFileAsync($file)) ([Windows.Data.Pdf.PdfDocument])
    if ($document.PageCount -gt 60) { throw 'Le PDF dépasse la limite de 60 pages pour l’OCR local.' }
    for ($index = 0; $index -lt $document.PageCount; $index++) {
      $page = $document.GetPage([uint32]$index)
      $stream = [Windows.Storage.Streams.InMemoryRandomAccessStream]::new()
      try {
        $options = [Windows.Data.Pdf.PdfPageRenderOptions]::new()
        $options.DestinationWidth = [uint32][Math]::Ceiling($page.Size.Width * 1.5625)
        $options.DestinationHeight = [uint32][Math]::Ceiling($page.Size.Height * 1.5625)
        Wait-WinRtOperation ($page.RenderToStreamAsync($stream, $options)) $null | Out-Null
        $stream.Seek(0)
        $decoder = Wait-WinRtOperation ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($stream)) ([Windows.Graphics.Imaging.BitmapDecoder])
        $bitmap = Wait-WinRtOperation ($decoder.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
        try {
          $result = Wait-WinRtOperation ($engine.RecognizeAsync($bitmap)) ([Windows.Media.Ocr.OcrResult])
          $text = ($result.Lines | ForEach-Object { $_.Text }) -join "`n"
          $pages.Add([pscustomobject]@{ page = $index + 1; width = $bitmap.PixelWidth; height = $bitmap.PixelHeight; text = $text })
        } finally { $bitmap.Dispose() }
      } finally { $stream.Dispose() }
    }
  } else {
    $imageStream = Wait-WinRtOperation ($file.OpenAsync([Windows.Storage.FileAccessMode]::Read)) ([Windows.Storage.Streams.IRandomAccessStream])
    $decoder = Wait-WinRtOperation ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($imageStream)) ([Windows.Graphics.Imaging.BitmapDecoder])
    $bitmap = Wait-WinRtOperation ($decoder.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
    try {
      $result = Wait-WinRtOperation ($engine.RecognizeAsync($bitmap)) ([Windows.Media.Ocr.OcrResult])
      if ($JpegOutputPath) {
        $jpegPath = [IO.Path]::GetFullPath($JpegOutputPath)
        $jpegFile = Wait-WinRtOperation ([Windows.Storage.StorageFile]::GetFileFromPathAsync($jpegPath)) ([Windows.Storage.StorageFile])
        $jpegStream = Wait-WinRtOperation ($jpegFile.OpenAsync([Windows.Storage.FileAccessMode]::ReadWrite)) ([Windows.Storage.Streams.IRandomAccessStream])
        $encoder = Wait-WinRtOperation ([Windows.Graphics.Imaging.BitmapEncoder]::CreateAsync([Windows.Graphics.Imaging.BitmapEncoder]::JpegEncoderId, $jpegStream)) ([Windows.Graphics.Imaging.BitmapEncoder])
        $encoder.SetSoftwareBitmap($bitmap)
        Wait-WinRtOperation ($encoder.FlushAsync()) $null | Out-Null
      }
      $text = ($result.Lines | ForEach-Object { $_.Text }) -join "`n"
      $pages.Add([pscustomobject]@{ page = 1; width = $bitmap.PixelWidth; height = $bitmap.PixelHeight; text = $text })
    } finally { $bitmap.Dispose() }
  }
  [pscustomobject]@{
    engine = 'Windows OCR (fr-FR)'
    status = if (-not @($pages | Where-Object { $_.text.Trim() }).Count) { 'no-text-detected' }
      elseif (@($pages | Where-Object { -not $_.text.Trim() }).Count) { 'partial-text' }
      else { 'text-extracted' }
    pages = @($pages)
  } | ConvertTo-Json -Depth 5 -Compress
} finally { }
