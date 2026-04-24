# Setup-Android-SDK.ps1
# Script para configurar Android SDK y adb automáticamente

Write-Host "================================================" -ForegroundColor Cyan
Write-Host "   Configurador de Android SDK para Mensajitos  " -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan

# Paso 1: Detectar si Android Studio está instalado
Write-Host "`n[1] Buscando Android Studio..." -ForegroundColor Yellow

$AndroidStudioPaths = @(
    "C:\Program Files\Android\Android Studio",
    "C:\Program Files (x86)\Android\Android Studio",
    "$env:LOCALAPPDATA\Android\Sdk"
)

$FoundSDKPath = $null

foreach ($path in $AndroidStudioPaths) {
    if (Test-Path $path) {
        Write-Host "✓ Encontrado: $path" -ForegroundColor Green
        $FoundSDKPath = $path
        break
    }
}

if (-not $FoundSDKPath) {
    Write-Host "✗ Android Studio no encontrado en ubicaciones estándar" -ForegroundColor Red
    Write-Host "`n¿Dónde está tu carpeta de Android SDK?" -ForegroundColor Yellow
    Write-Host "Ejemplo: C:\Users\TuUsuario\AppData\Local\Android\Sdk" -ForegroundColor Gray
    
    $SDKPath = Read-Host "Ingresa la ruta completa del Android SDK"
    
    if (-not (Test-Path $SDKPath)) {
        Write-Host "✗ La ruta no existe: $SDKPath" -ForegroundColor Red
        Write-Host "`nDescarga e instala Android Studio desde: https://developer.android.com/studio" -ForegroundColor Yellow
        exit 1
    }
} else {
    $SDKPath = $FoundSDKPath
}

# Paso 2: Configurar ANDROID_HOME
Write-Host "`n[2] Configurando ANDROID_HOME..." -ForegroundColor Yellow

if ($PSVersionTable.PSVersion.Major -lt 6) {
    # PowerShell 5.1 (Windows)
    [Environment]::SetEnvironmentVariable("ANDROID_HOME", $SDKPath, "User")
    Write-Host "✓ ANDROID_HOME configurado (requiere reiniciar PowerShell)" -ForegroundColor Green
} else {
    # PowerShell Core
    $env:ANDROID_HOME = $SDKPath
    [Environment]::SetEnvironmentVariable("ANDROID_HOME", $SDKPath, "User")
    Write-Host "✓ ANDROID_HOME configurado" -ForegroundColor Green
}

# Paso 3: Agregar adb al PATH
Write-Host "`n[3] Configurando PATH para adb..." -ForegroundColor Yellow

$AdbPath = "$SDKPath\platform-tools"

if (-not (Test-Path $AdbPath)) {
    Write-Host "✗ platform-tools no encontrado en: $AdbPath" -ForegroundColor Red
    Write-Host "   Asegúrate de descargar Android SDK en Android Studio" -ForegroundColor Gray
    exit 1
}

$CurrentPath = [Environment]::GetEnvironmentVariable("Path", "User")

if ($CurrentPath -notlike "*$AdbPath*") {
    $NewPath = "$CurrentPath;$AdbPath"
    [Environment]::SetEnvironmentVariable("Path", $NewPath, "User")
    Write-Host "✓ adb agregado al PATH" -ForegroundColor Green
} else {
    Write-Host "✓ adb ya está en PATH" -ForegroundColor Green
}

# Paso 4: Verificar adb
Write-Host "`n[4] Verificando adb..." -ForegroundColor Yellow

$env:Path = [Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [Environment]::GetEnvironmentVariable("Path", "User")
$env:ANDROID_HOME = $SDKPath

$adbVersion = & "$AdbPath\adb.exe" --version 2>&1

if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ adb funciona correctamente:" -ForegroundColor Green
    Write-Host "   $($adbVersion[0])" -ForegroundColor Gray
} else {
    Write-Host "✗ Error al ejecutar adb" -ForegroundColor Red
    exit 1
}

# Paso 5: Verificar dispositivos
Write-Host "`n[5] Buscando dispositivos conectados..." -ForegroundColor Yellow

$devices = & "$AdbPath\adb.exe" devices 2>&1

Write-Host $devices -ForegroundColor Gray

Write-Host "`n================================================" -ForegroundColor Green
Write-Host "  ✓ Configuración completada exitosamente!  " -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Green

Write-Host "`n📱 Próximos pasos:" -ForegroundColor Cyan
Write-Host "   1. Cierra y reabre PowerShell" -ForegroundColor Gray
Write-Host "   2. Ejecuta: cd E:\mensajitos-rapiditos" -ForegroundColor Gray
Write-Host "   3. Ejecuta: npx expo run:android" -ForegroundColor Gray
Write-Host "`n💡 Si no ves tu dispositivo arriba, conecta el teléfono por USB" -ForegroundColor Yellow
