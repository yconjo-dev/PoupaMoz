# Script para Deploy no GitHub

Write-Host "Preparando para enviar PoupaMoz para o GitHub..." -ForegroundColor Cyan
Write-Host ""

# 1. Verificar se git esta instalado
Write-Host "1. Verificando Git..." -ForegroundColor Yellow
$gitVersion = git --version 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERRO: Git nao esta instalado!" -ForegroundColor Red
    Write-Host "Baixe em: https://git-scm.com/download/win" -ForegroundColor Yellow
    exit 1
}
Write-Host "OK - Git instalado: $gitVersion" -ForegroundColor Green
Write-Host ""

# 2. Inicializar repositorio
Write-Host "2. Inicializando repositorio Git..." -ForegroundColor Yellow
if (Test-Path ".git") {
    Write-Host "AVISO: Repositorio Git ja existe" -ForegroundColor Yellow
} else {
    git init
    Write-Host "OK - Repositorio inicializado" -ForegroundColor Green
}
Write-Host ""

# 3. Adicionar todos os arquivos
Write-Host "3. Adicionando arquivos..." -ForegroundColor Yellow
git add .
Write-Host "OK - Arquivos adicionados" -ForegroundColor Green
Write-Host ""

# 4. Criar commit inicial
Write-Host "4. Criando commit inicial..." -ForegroundColor Yellow
git commit -m "feat: projeto PoupaMoz completo com autenticacao e CRUD"
Write-Host "OK - Commit criado" -ForegroundColor Green
Write-Host ""

# 5. Renomear branch para main
Write-Host "5. Configurando branch principal..." -ForegroundColor Yellow
git branch -M main
Write-Host "OK - Branch configurada como 'main'" -ForegroundColor Green
Write-Host ""

Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "REPOSITORIO LOCAL PRONTO!" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "PROXIMO PASSO:" -ForegroundColor Yellow
Write-Host "1. Crie um repositorio no GitHub" -ForegroundColor White
Write-Host "2. Copie a URL do repositorio (ex: https://github.com/seu-usuario/PoupaMoz.git)" -ForegroundColor White
Write-Host "3. Execute:" -ForegroundColor White
Write-Host "   git remote add origin URL_DO_SEU_REPOSITORIO" -ForegroundColor Cyan
Write-Host "   git push -u origin main" -ForegroundColor Cyan
Write-Host ""
