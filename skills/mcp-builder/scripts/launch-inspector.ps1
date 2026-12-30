<#
.SYNOPSIS
    Lance l'Inspecteur officiel Model Context Protocol (MCP) sur un serveur cible.

.DESCRIPTION
    Ce script automatise la détection de l'environnement (Python, Node/TypeScript)
    et lance npx @modelcontextprotocol/inspector avec les drapeaux recommandés.

.EXAMPLE
    .\launch-inspector.ps1 -Command "python" -ServerScript "server.py"
    .\launch-inspector.ps1 -Command "node" -ServerScript "dist/index.js" -Port 5173
#>

param (
    [Parameter(Mandatory = $false)]
    [string]$Command = "python",

    [Parameter(Mandatory = $false)]
    [string]$ServerScript = "server.py",

    [Parameter(Mandatory = $false)]
    [int]$Port = 5173,

    [Parameter(Mandatory = $false)]
    [switch]$CliOnly
)

Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host " 🔍 MCP SUITE - Lancement du MCP Inspector" -ForegroundColor Green
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "Commande serveur : $Command $ServerScript" -ForegroundColor Yellow
Write-Host "Port Web         : $Port" -ForegroundColor Yellow

# Vérifier si npx est disponible
if (-not (Get-Command "npx" -ErrorAction SilentlyContinue)) {
    Write-Error "Node.js et npx sont requis pour exécuter le MCP Inspector. Veuillez installer Node.js."
    exit 1
}

$InspectorArgs = @("@modelcontextprotocol/inspector")

if ($CliOnly) {
    $InspectorArgs += "--cli"
} else {
    $InspectorArgs += "--port"
    $InspectorArgs += "$Port"
}

$InspectorArgs += $Command
$InspectorArgs += $ServerScript

Write-Host "`nExécution de : npx $($InspectorArgs -join ' ')`n" -ForegroundColor DarkGray
& npx @InspectorArgs

