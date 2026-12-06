Set-Location 'c:\클로드 코딩\스킬 퀴즈 게임'
New-Item -ItemType Directory -Force public/assets | Out-Null
Copy-Item '여섯 모둠 점수판.png','카드 뒷면.png','카드 펼친면.png','캐릭터6종.png','퀴즈선택창.png' public/assets/
Add-Type -AssemblyName System.Drawing
$src = [System.Drawing.Image]::FromFile((Resolve-Path '카드 펼친면.png'))
$w = [int]($src.Width / 3)
for ($i = 0; $i -lt 3; $i++) {
    $bmp = New-Object System.Drawing.Bitmap $w, $src.Height
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $srcRect = New-Object System.Drawing.Rectangle ($i * $w), 0, $w, $src.Height
    $dstRect = New-Object System.Drawing.Rectangle 0, 0, $w, $src.Height
    $g.DrawImage($src, $dstRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)
    $bmp.Save("public/assets/card-$($i + 1).png", [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $bmp.Dispose()
}
$src.Dispose()
npm install
