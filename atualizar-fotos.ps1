# =====================================================================
#  atualizar-fotos.ps1
#  Lê todas as fotos da pasta "fotos", descobre a data de cada uma,
#  gera versões leves para o site (fotos-web) e cria o arquivo
#  fotos-web/fotos.js que o index.html usa.
#
#  Como usar: clique com o botão direito > "Executar com o PowerShell"
#  (ou: powershell -ExecutionPolicy Bypass -File atualizar-fotos.ps1)
#  Rode de novo sempre que adicionar ou remover fotos.
# =====================================================================
Add-Type -AssemblyName PresentationCore, WindowsBase

$raiz    = Split-Path -Parent $MyInvocation.MyCommand.Path
$origem  = Join-Path $raiz 'fotos'
$saida   = Join-Path $raiz 'fotos-web'
$pMini   = Join-Path $saida 'mini'     # miniaturas da galeria
$pGrande = Join-Path $saida 'grande'   # versão ampliada
$TAM_MINI = 640
$TAM_GRANDE = 1800
New-Item -ItemType Directory -Force $pMini, $pGrande | Out-Null

$extensoes = '.jpg', '.jpeg', '.png', '.heic', '.heif', '.webp', '.bmp', '.gif', '.tif', '.tiff'

function Ler-Info($caminho) {
  $info = @{ Data = $null; Orientacao = 1 }
  $s = $null
  try {
    $s = [IO.File]::OpenRead($caminho)
    $dec = [Windows.Media.Imaging.BitmapDecoder]::Create($s,
      [Windows.Media.Imaging.BitmapCreateOptions]::DelayCreation,
      [Windows.Media.Imaging.BitmapCacheOption]::None)
    $md = $dec.Frames[0].Metadata
    if ($md) {
      try { if ($md.DateTaken) { $info.Data = [datetime]::Parse($md.DateTaken) } } catch {}
      try { $o = $md.GetQuery('System.Photo.Orientation'); if ($o) { $info.Orientacao = [int]$o } } catch {}
    }
  } catch {} finally { if ($s) { $s.Close() } }
  return $info
}

function Data-PeloNome($nome) {
  # aceita: 20230912_221717, IMG-20220916-WA0038, IMG_20221008_180432_271, SGCAM_20250306_235228802...
  $m = [regex]::Match($nome, '(?<!\d)(20\d{2})(\d{2})(\d{2})(?:[_-](\d{2})(\d{2})(\d{2}))?')
  if (-not $m.Success) { return $null }
  $a = [int]$m.Groups[1].Value; $me = [int]$m.Groups[2].Value; $d = [int]$m.Groups[3].Value
  if ($a -lt 2010 -or $me -lt 1 -or $me -gt 12 -or $d -lt 1 -or $d -gt 31) { return $null }
  $h = 0; $mi = 0; $se = 0
  if ($m.Groups[4].Success) { $h = [int]$m.Groups[4].Value; $mi = [int]$m.Groups[5].Value; $se = [int]$m.Groups[6].Value }
  try { return Get-Date -Year $a -Month $me -Day $d -Hour ([math]::Min($h,23)) -Minute ([math]::Min($mi,59)) -Second ([math]::Min($se,59)) } catch { return $null }
}

function Salvar-Jpeg($caminho, $destino, $tamanho, $orientacao) {
  $img = New-Object Windows.Media.Imaging.BitmapImage
  $img.BeginInit()
  $img.UriSource = New-Object Uri($caminho)
  $img.CacheOption = [Windows.Media.Imaging.BitmapCacheOption]::OnLoad
  $img.CreateOptions = [Windows.Media.Imaging.BitmapCreateOptions]::IgnoreColorProfile
  $img.EndInit()
  $fonte = $img
  # reduz mantendo proporção
  $maior = [math]::Max($img.PixelWidth, $img.PixelHeight)
  if ($maior -gt $tamanho) {
    $esc = $tamanho / $maior
    $fonte = New-Object Windows.Media.Imaging.TransformedBitmap($fonte, (New-Object Windows.Media.ScaleTransform($esc, $esc)))
  }
  # corrige a rotação do celular (EXIF)
  $ang = switch ($orientacao) { 3 { 180 } 6 { 90 } 8 { 270 } default { 0 } }
  if ($ang -ne 0) {
    $fonte = New-Object Windows.Media.Imaging.TransformedBitmap($fonte, (New-Object Windows.Media.RotateTransform($ang)))
  }
  $enc = New-Object Windows.Media.Imaging.JpegBitmapEncoder
  $enc.QualityLevel = 84
  $enc.Frames.Add([Windows.Media.Imaging.BitmapFrame]::Create($fonte))
  $fs = [IO.File]::Create($destino)
  try { $enc.Save($fs) } finally { $fs.Close() }
}

$lista = @()
$arquivos = Get-ChildItem $origem -File | Where-Object { $extensoes -contains $_.Extension.ToLower() } | Sort-Object Name
$i = 0
foreach ($f in $arquivos) {
  $i++
  $base = [IO.Path]::GetFileNameWithoutExtension($f.Name)
  $id = ($base -replace '[^\w\-]+', '_').Trim('_')      # nome seguro para a web
  $mini = Join-Path $pMini "$id.jpg"
  $grande = Join-Path $pGrande "$id.jpg"
  Write-Host ("[{0}/{1}] {2}" -f $i, $arquivos.Count, $f.Name)

  $info = Ler-Info $f.FullName
  $data = $info.Data
  $fonteData = 'exif'
  if (-not $data) { $data = Data-PeloNome $base; $fonteData = 'nome' }
  if (-not $data) { $fonteData = 'nenhuma' }

  try {
    $itemMini = Get-Item $mini -ErrorAction SilentlyContinue
    if ($itemMini -and $itemMini.Name -cne "$id.jpg") { Remove-Item -LiteralPath $itemMini.FullName -Force; $itemMini = $null }
    if (-not $itemMini -or $itemMini.LastWriteTime -le $f.LastWriteTime -or $itemMini.Length -eq $f.Length) {
      Salvar-Jpeg $f.FullName $mini $TAM_MINI $info.Orientacao
    }
    $itemGrande = Get-Item $grande -ErrorAction SilentlyContinue
    if ($itemGrande -and $itemGrande.Name -cne "$id.jpg") { Remove-Item -LiteralPath $itemGrande.FullName -Force; $itemGrande = $null }
    if (-not $itemGrande -or $itemGrande.LastWriteTime -le $f.LastWriteTime -or $itemGrande.Length -eq $f.Length) {
      Salvar-Jpeg $f.FullName $grande $TAM_GRANDE $info.Orientacao
    }
  } catch {
    Write-Warning "  Não consegui converter $($f.Name): $($_.Exception.Message)"
    continue
  }

  $lista += [pscustomobject]@{
    id       = $id
    original = $f.Name
    data     = if ($data) { $data.ToString('yyyy-MM-ddTHH:mm:ss') } else { $null }
    origem   = $fonteData
  }
}

# remove versões de fotos que não existem mais ou que não sejam .jpg minúsculo
$ids = $lista.id
Get-ChildItem $pMini, $pGrande -File | Where-Object { $ids -notcontains $_.BaseName -or $_.Extension -cne '.jpg' } | Remove-Item -Force

# ordena por data (do primeiro ao último), deixando fotos sem data depois e 20240601_153650 por último em destaque
$lista = @(
  $lista | Where-Object { $_.id -ne '20240601_153650' -and $_.data } | Sort-Object data, original
  $lista | Where-Object { $_.id -ne '20240601_153650' -and -not $_.data } | Sort-Object original
  $lista | Where-Object { $_.id -eq '20240601_153650' }
)

$json = $lista | ConvertTo-Json -Depth 3
if ($lista.Count -eq 1) { $json = "[$json]" }
$conteudo = "// Arquivo gerado automaticamente por atualizar-fotos.ps1 em $(Get-Date -Format 'dd/MM/yyyy HH:mm')`r`n// Não edite à mão: rode o script novamente.`r`nwindow.FOTOS = $json;`r`n"
[IO.File]::WriteAllText((Join-Path $saida 'fotos.js'), $conteudo, (New-Object Text.UTF8Encoding($false)))

$sem = @($lista | Where-Object { -not $_.data })
Write-Host ""
Write-Host "Pronto! $($lista.Count) fotos processadas." -ForegroundColor Green
if ($sem.Count) {
  Write-Host "$($sem.Count) fotos sem data (aparecem em 'momentos sem data'):" -ForegroundColor Yellow
  $sem | ForEach-Object { Write-Host "  - $($_.original)" }
}
