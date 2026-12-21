$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot

$envFile = Join-Path $PSScriptRoot '.env'
if (-not (Test-Path -LiteralPath $envFile)) {
    throw '`.env` fayli topilmadi. `.env.example` dan nusxa oling.'
}

$envLines = Get-Content -LiteralPath $envFile
if (-not ($envLines | Where-Object { $_ -match '^TELEGRAM_BOT_TOKEN=.+$' })) { throw '`.env` faylida Telegram tokenini kiriting.' }
if (-not ($envLines | Where-Object { $_ -match '^WEBAPP_URL=https://\S+$' })) { throw '`.env` faylida HTTPS WEBAPP_URL manzilini kiriting.' }

$python = Join-Path $PSScriptRoot '.venv\Scripts\python.exe'
if (-not (Test-Path -LiteralPath $python)) {
    py -m venv (Join-Path $PSScriptRoot '.venv')
    if ($LASTEXITCODE -ne 0) { throw 'Python virtual muhitini yaratib bo‘lmadi.' }
}

& $python -m pip install -r (Join-Path $PSScriptRoot 'requirements.txt')
if ($LASTEXITCODE -ne 0) { throw 'Python paketlarini o‘rnatib bo‘lmadi.' }

& $python (Join-Path $PSScriptRoot 'src\bot.py')

