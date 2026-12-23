# Script de Correcao Automatica do PoupaMoz
Write-Host "Corrigindo versoes de dependencias..." -ForegroundColor Cyan
Write-Host ""

# Parar servidor se estiver rodando
Write-Host "Garantindo que nao ha servidor rodando..." -ForegroundColor Yellow
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue

# Limpar node_modules
Write-Host "Deletando node_modules..." -ForegroundColor Yellow
if (Test-Path "node_modules") {
    Remove-Item -Recurse -Force node_modules
    Write-Host "OK - node_modules deletado" -ForegroundColor Green
}

# Limpar package-lock.json
Write-Host "Deletando package-lock.json..." -ForegroundColor Yellow
if (Test-Path "package-lock.json") {
    Remove-Item -Force package-lock.json
    Write-Host "OK - package-lock.json deletado" -ForegroundColor Green
}

# Limpar cache do npm
Write-Host "Limpando cache do npm..." -ForegroundColor Yellow
npm cache clean --force
Write-Host "OK - Cache limpo" -ForegroundColor Green

Write-Host ""
Write-Host "Instalando dependencias corretas..." -ForegroundColor Cyan
Write-Host "Isso pode demorar alguns minutos..." -ForegroundColor Yellow
Write-Host ""

# Instalar dependências
npm install

Write-Host ""
Write-Host "Instalacao concluida!" -ForegroundColor Green
Write-Host ""

# Verificar versões
Write-Host "Verificando versoes instaladas..." -ForegroundColor Cyan
npm list react-router-dom zod vite --depth=0

Write-Host ""
Write-Host "CORRECAO COMPLETA!" -ForegroundColor Green
Write-Host ""
Write-Host "Agora execute: npm run dev" -ForegroundColor Cyan
Write-Host "E abra: http://localhost:5173" -ForegroundColor Cyan
Write-Host ""
