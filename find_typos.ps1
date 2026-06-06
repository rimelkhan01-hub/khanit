$content = Get-Content -Encoding UTF8 -Path 'C:\Users\user\.gemini\antigravity\scratch\khan-it-management\index.html'
$results = @()
for ($i = 0; $i -lt $content.Length; $i++) {
    if ($content[$i] -match 'ভাড়া') {
        $results += "$($i + 1): $($content[$i])"
    }
}
$results | Out-File -Encoding UTF8 -FilePath 'C:\Users\user\.gemini\antigravity\scratch\khan-it-management\typo_lines.txt'
