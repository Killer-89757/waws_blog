$ErrorActionPreference = "Stop"

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$PostsDir = "F:\2026_05_10\waws520\source\_posts"
$ImgRoot = "F:\2026_05_10\waws520\source\img"
$TemplatePath = Join-Path $PostsDir "mode_blog.md"
$TopIndexImgDir = Join-Path $ImgRoot "top_index_img"
$ImageExtensions = @(".jpg", ".jpeg", ".png", ".gif", ".webp", ".bmp", ".svg", ".avif")

function Test-IsRemoteOrSpecialPath {
    param([string]$PathText)

    return $PathText -match "^(?i)(https?:)?//|^(?i)data:|^(?i)mailto:|^#"
}

function Get-DatePartsFromFolderName {
    param([string]$FolderName)

    if ($FolderName -notmatch "^(?<year>\d{4})_(?<month>\d{2})_(?<day>\d{2})(?:_|$)") {
        throw "Folder name must start with YYYY_MM_DD, for example 2026_05_16_787699: $FolderName"
    }

    $dateText = "$($Matches.year)_$($Matches.month)_$($Matches.day)"
    $null = [datetime]::ParseExact($dateText, "yyyy_MM_dd", $null)

    return [pscustomobject]@{
        Month = "$($Matches.year)_$($Matches.month)"
        Day = $dateText
    }
}

function Split-MarkdownTarget {
    param([string]$Target)

    $pathOnly = $Target
    $suffix = ""

    $hashIndex = $pathOnly.IndexOf("#")
    if ($hashIndex -ge 0) {
        $suffix = $pathOnly.Substring($hashIndex)
        $pathOnly = $pathOnly.Substring(0, $hashIndex)
    }

    $queryIndex = $pathOnly.IndexOf("?")
    if ($queryIndex -ge 0) {
        $suffix = $pathOnly.Substring($queryIndex) + $suffix
        $pathOnly = $pathOnly.Substring(0, $queryIndex)
    }

    return [pscustomobject]@{
        Path = $pathOnly
        Suffix = $suffix
    }
}

function Convert-ImagePathForHexo {
    param(
        [string]$PathText,
        [string]$MonthFolder,
        [string]$DayFolder,
        [string]$AssetFolderName
    )

    $split = Split-MarkdownTarget -Target $PathText
    $normalized = ($split.Path -replace "/", "\").Trim()

    while ($normalized.StartsWith(".\")) {
        $normalized = $normalized.Substring(2)
    }
    while ($normalized.StartsWith("\")) {
        $normalized = $normalized.Substring(1)
    }

    $targetPrefix = "img\$MonthFolder\$DayFolder\"
    if ($normalized.StartsWith($targetPrefix, [System.StringComparison]::OrdinalIgnoreCase)) {
        return $normalized + $split.Suffix
    }

    $assetPrefix = "$AssetFolderName\"
    if ($normalized.Equals($AssetFolderName, [System.StringComparison]::OrdinalIgnoreCase)) {
        return $targetPrefix + $AssetFolderName + $split.Suffix
    }

    $assetIndex = $normalized.IndexOf($assetPrefix, [System.StringComparison]::OrdinalIgnoreCase)
    if ($assetIndex -ge 0) {
        return $targetPrefix + $normalized.Substring($assetIndex) + $split.Suffix
    }

    if ($normalized.StartsWith("img\", [System.StringComparison]::OrdinalIgnoreCase)) {
        $normalized = $normalized.Substring(4)
    }

    return $targetPrefix + $AssetFolderName + "\" + $normalized + $split.Suffix
}

function Update-MarkdownImageLinks {
    param(
        [string]$Content,
        [string]$MonthFolder,
        [string]$DayFolder,
        [string]$AssetFolderName
    )

    $pattern = '!\[([^\]]*)\]\(([^)]+)\)'

    return [regex]::Replace($Content, $pattern, {
        param($Match)

        $alt = $Match.Groups[1].Value
        $rawTarget = $Match.Groups[2].Value.Trim()
        $quote = ""
        $target = $rawTarget

        if (
            ($target.StartsWith('"') -and $target.EndsWith('"')) -or
            ($target.StartsWith("'") -and $target.EndsWith("'"))
        ) {
            $quote = $target.Substring(0, 1)
            $target = $target.Substring(1, $target.Length - 2)
        }

        if (Test-IsRemoteOrSpecialPath $target) {
            return $Match.Value
        }

        $newTarget = Convert-ImagePathForHexo `
            -PathText $target `
            -MonthFolder $MonthFolder `
            -DayFolder $DayFolder `
            -AssetFolderName $AssetFolderName

        return "![$alt]($quote$newTarget$quote)"
    })
}

function Assert-SafeChildFolder {
    param(
        [string]$Target,
        [string]$ExpectedParent,
        [string]$ActionName
    )

    $targetFull = [System.IO.Path]::GetFullPath($Target).TrimEnd('\')
    $parentFull = [System.IO.Path]::GetFullPath($ExpectedParent).TrimEnd('\')
    $actualParent = [System.IO.Path]::GetDirectoryName($targetFull)

    if ([string]::IsNullOrWhiteSpace($actualParent)) {
        throw "Refusing to $ActionName a filesystem root: $targetFull"
    }

    if (-not $actualParent.Equals($parentFull, [System.StringComparison]::OrdinalIgnoreCase)) {
        throw "Refusing to $ActionName a folder outside expected parent: $targetFull"
    }

    if ($targetFull.Equals($parentFull, [System.StringComparison]::OrdinalIgnoreCase)) {
        throw "Refusing to $ActionName the parent folder itself: $targetFull"
    }

    if (-not (Test-Path -LiteralPath $targetFull -PathType Container)) {
        throw "$ActionName target is not a folder: $targetFull"
    }

    return $targetFull
}

function Select-AssetFolderForMarkdown {
    param(
        [System.IO.FileInfo]$MarkdownFile,
        [array]$AssetFolders
    )

    if ($AssetFolders.Count -eq 1) {
        return $AssetFolders[0]
    }

    $content = Get-Content -LiteralPath $MarkdownFile.FullName -Raw -Encoding UTF8
    $matched = @($AssetFolders | Where-Object {
        $content.IndexOf($_.Name, [System.StringComparison]::OrdinalIgnoreCase) -ge 0
    })

    if ($matched.Count -eq 1) {
        return $matched[0]
    }

    throw "Cannot choose image folder for markdown '$($MarkdownFile.Name)' in '$($MarkdownFile.Directory.FullName)'. Keep one dated image folder next to the markdown, or reference exactly one folder name in the markdown."
}

function Get-RandomTopIndexImageName {
    param([array]$TopIndexImages)

    if ($TopIndexImages.Count -lt 1) {
        throw "No top index images found in: $TopIndexImgDir"
    }

    return (@($TopIndexImages) | Get-Random).Name
}

function New-PostHeaderFromTemplate {
    param(
        [string]$TemplatePath,
        [string]$Title,
        [array]$TopIndexImages
    )

    if (-not (Test-Path -LiteralPath $TemplatePath -PathType Leaf)) {
        throw "Template file not found: $TemplatePath"
    }

    $template = Get-Content -LiteralPath $TemplatePath -Raw -Encoding UTF8
    $topImage = Get-RandomTopIndexImageName -TopIndexImages $TopIndexImages
    $coverImage = Get-RandomTopIndexImageName -TopIndexImages $TopIndexImages
    $today = Get-Date -Format "yyyy-MM-dd HH:mm:ss"

    $template = [regex]::Replace($template, '(?m)^title:\s*.*$', "title: $Title", 1)
    $template = [regex]::Replace($template, '(?m)^date:\s*.*$', "date: $today", 1)
    $template = [regex]::Replace($template, '(?m)^updated:\s*.*$', "updated: $today", 1)
    $template = [regex]::Replace($template, '(?m)^top_img:\s*.*$', "top_img: img\top_index_img\$topImage", 1)
    $template = [regex]::Replace($template, '(?m)^cover:\s*.*$', "cover: img\top_index_img\$coverImage", 1)

    return $template.TrimEnd()
}

New-Item -ItemType Directory -Force -Path $PostsDir | Out-Null
New-Item -ItemType Directory -Force -Path $ImgRoot | Out-Null

if (-not (Test-Path -LiteralPath $TemplatePath -PathType Leaf)) {
    throw "Template file not found: $TemplatePath"
}

if (-not (Test-Path -LiteralPath $TopIndexImgDir -PathType Container)) {
    throw "Top index image folder not found: $TopIndexImgDir"
}

$TopIndexImages = @(Get-ChildItem -LiteralPath $TopIndexImgDir -File | Where-Object {
    $ImageExtensions -contains $_.Extension.ToLowerInvariant()
})

if ($TopIndexImages.Count -lt 1) {
    throw "No top index images found in: $TopIndexImgDir"
}

$articleFolders = @(Get-ChildItem -LiteralPath $ScriptDir -Directory)

if ($articleFolders.Count -eq 0) {
    Write-Host "No article folders found under: $ScriptDir"
    exit 0
}

$copiedMd = 0
$movedFolders = 0
$movedImages = 0
$deletedArticleFolders = 0

foreach ($articleFolder in $articleFolders) {
    $safeArticleFolder = Assert-SafeChildFolder `
        -Target $articleFolder.FullName `
        -ExpectedParent $ScriptDir `
        -ActionName "process"

    $mdFiles = @(Get-ChildItem -LiteralPath $safeArticleFolder -File -Filter "*.md")
    $assetFolders = @(Get-ChildItem -LiteralPath $safeArticleFolder -Directory | Where-Object {
        $_.Name -match "^\d{4}_\d{2}_\d{2}(?:_|$)"
    })

    if ($mdFiles.Count -eq 0) {
        Write-Host "Skipped folder without markdown: $safeArticleFolder"
        continue
    }

    if ($assetFolders.Count -eq 0) {
        throw "No dated image folder found in: $safeArticleFolder"
    }

    $movedForArticle = @{}

    foreach ($md in $mdFiles) {
        $sourceFolder = Select-AssetFolderForMarkdown -MarkdownFile $md -AssetFolders $assetFolders
        $dateParts = Get-DatePartsFromFolderName -FolderName $sourceFolder.Name
        $monthDir = Join-Path $ImgRoot $dateParts.Month
        $dayDir = Join-Path $monthDir $dateParts.Day
        $targetAssetDir = Join-Path $dayDir $sourceFolder.Name

        New-Item -ItemType Directory -Force -Path $monthDir | Out-Null
        New-Item -ItemType Directory -Force -Path $dayDir | Out-Null

        if (-not $movedForArticle.ContainsKey($sourceFolder.FullName)) {
            $safeSource = Assert-SafeChildFolder `
                -Target $sourceFolder.FullName `
                -ExpectedParent $safeArticleFolder `
                -ActionName "move"

            if (Test-Path -LiteralPath $targetAssetDir) {
                throw "Target image folder already exists: $targetAssetDir"
            }

            Move-Item -LiteralPath $safeSource -Destination $dayDir

            $movedForArticle[$sourceFolder.FullName] = [pscustomobject]@{
                Month = $dateParts.Month
                Day = $dateParts.Day
                Name = $sourceFolder.Name
                Target = $targetAssetDir
            }

            $movedImages += (Get-ChildItem -LiteralPath $targetAssetDir -Recurse -File -ErrorAction SilentlyContinue |
                Where-Object { $ImageExtensions -contains $_.Extension.ToLowerInvariant() }).Count

            $movedFolders += 1
            Write-Host "Moved image folder: $safeSource -> $targetAssetDir"
        }

        $folderInfo = $movedForArticle[$sourceFolder.FullName]
        $targetMd = Join-Path $PostsDir $md.Name
        $content = Get-Content -LiteralPath $md.FullName -Raw -Encoding UTF8
        $updated = Update-MarkdownImageLinks `
            -Content $content `
            -MonthFolder $folderInfo.Month `
            -DayFolder $folderInfo.Day `
            -AssetFolderName $folderInfo.Name

        $title = [System.IO.Path]::GetFileNameWithoutExtension($md.Name)
        $header = New-PostHeaderFromTemplate `
            -TemplatePath $TemplatePath `
            -Title $title `
            -TopIndexImages $TopIndexImages
        $finalContent = $header + [Environment]::NewLine + [Environment]::NewLine + $updated.TrimStart()

        Set-Content -LiteralPath $targetMd -Value $finalContent -Encoding UTF8
        $copiedMd += 1
        Write-Host "Copied markdown: $($md.FullName) -> $targetMd"
    }

    $deleteTarget = Assert-SafeChildFolder `
        -Target $safeArticleFolder `
        -ExpectedParent $ScriptDir `
        -ActionName "delete"

    Remove-Item -LiteralPath $deleteTarget -Recurse -Force
    $deletedArticleFolders += 1
    Write-Host "Deleted article folder: $deleteTarget"
}

Write-Host ""
Write-Host "Markdown files copied: $copiedMd"
Write-Host "Image folders moved: $movedFolders"
Write-Host "Image files moved: $movedImages"
Write-Host "Article folders deleted: $deletedArticleFolders"
Write-Host "Posts target: $PostsDir"
Write-Host "Images target: $ImgRoot"
