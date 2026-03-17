# Fix remaining TypeScript syntax issues
$jsFiles = Get-ChildItem -Path "src" -Filter "*.js" -Recurse
$jsxFiles = Get-ChildItem -Path "src" -Filter "*.jsx" -Recurse

foreach ($file in ($jsFiles + $jsxFiles)) {
    Write-Host "Fixing TypeScript syntax in $($file.FullName)"
    $content = Get-Content $file.FullName -Raw
    
    # Remove type annotations from function parameters
    $content = $content -replace '\(([^)]+):\s*\w+\)', '($1)'
    $content = $content -replace '\(([^)]+):\s*\{\w+\}\)', '($1)'
    $content = $content -replace '\(([^)]+):\s*\w+\[\]', '($1)'
    $content = $content -replace '\(([^)]+):\s*React\.\w+\)', '($1)'
    
    # Remove type annotations from variable declarations
    $content = $content -replace 'const\s+(\w+)\s*:\s*\w+\s*=', 'const $1 ='
    $content = $content -replace 'let\s+(\w+)\s*:\s*\w+\s*=', 'let $1 ='
    $content = $content -replace 'var\s+(\w+)\s*:\s*\w+\s*=', 'var $1 ='
    
    # Remove type annotations from function return types
    $content = $content -replace '(\w+)\s*:\s*\w+\s*=>', '$1 =>'
    $content = $content -replace '(\w+)\s*:\s*\w+\s*\{', '$1 {'
    
    # Remove interface and type declarations
    $content = $content -replace 'interface\s+\w+\s*\{[^}]*\}', ''
    $content = $content -replace 'type\s+\w+\s*=', ''
    
    # Remove generic type parameters
    $content = $content -replace '<\w+>', ''
    $content = $content -replace '<\{\w+\}>', ''
    
    # Remove as keyword (type assertions)
    $content = $content -replace 'as\s+\w+', ''
    
    Set-Content -Path $file.FullName -Value $content
}

Write-Host "TypeScript syntax fixes complete!"
