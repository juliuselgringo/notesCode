# Gestion des Processus Node Fantômes

## Problème

Lors du développement, il peut arriver que des processus Node.js continuent de tourner en arrière-plan même après avoir fermé les terminaux. Ces processus "fantômes" occupent le port (ex: 3000) et empêchent le serveur de redémarrer correctement.

### Symptômes
- Le serveur semble démarrer puis se ferme immédiatement
- La page web continue de s'afficher même après avoir "tout fermé"
- Message d'erreur: `EADDRINUSE` (port déjà utilisé)
- Ctrl+F5 ne rafraîchit pas la page car l'ancien serveur répond toujours

## Cause

Les processus fantômes sont généralement créés par:
- Des commandes lancées avec `isBackground: true`
- Des tests de serveur non terminés proprement
- Des erreurs qui empêchent le serveur de se fermer correctement
- Fermeture brutale de terminal sans Ctrl+C

## Solutions

### 1. Lister les processus Node actifs

**PowerShell:**
```powershell
Get-Process node -ErrorAction SilentlyContinue | Select-Object Id, ProcessName, StartTime
```

**Bash:**
```bash
ps aux | grep node
```

### 2. Tuer un processus spécifique

**PowerShell:**
```powershell
Stop-Process -Id <PID> -Force
```

**Bash:**
```bash
kill -9 <PID>
```

### 3. Tuer TOUS les processus Node

**PowerShell:**
```powershell
Get-Process node | Stop-Process -Force
```

**Bash:**
```bash
pkill -9 node
```

### 4. Vérifier qu'un port est libre

**PowerShell:**
```powershell
netstat -ano | Select-String ":3000"
```

**Bash:**
```bash
netstat -tuln | grep 3000
# ou
lsof -i :3000
```

## Bonnes Pratiques

### ✅ À FAIRE
1. **Toujours arrêter le serveur avec Ctrl+C** avant de fermer le terminal
2. **Lancer le serveur en mode normal** (pas en background):
   ```bash
   npm run dev
   ```
3. **Utiliser nodemon** pour redémarrer automatiquement:
   ```bash
   npm install -D nodemon
   # package.json: "dev": "nodemon server.js"
   ```
4. **Vérifier les processus** avant de relancer le serveur

### ❌ À ÉVITER
1. Ne pas fermer le terminal brutalement sans arrêter le serveur
2. Ne pas lancer plusieurs instances du serveur simultanément
3. Ne pas ignorer les erreurs `EADDRINUSE`
4. Éviter les commandes avec `&` ou en background pour le développement

## Script de Nettoyage Rapide

Créer un fichier `kill-server.ps1`:
```powershell
# Tuer tous les processus Node
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force
Write-Host "✅ Tous les processus Node ont été arrêtés"
```

Ou `kill-server.sh`:
```bash
#!/bin/bash
pkill -9 node
echo "✅ Tous les processus Node ont été arrêtés"
```

## Notes Techniques

- **Exit Code 0**: Arrêt normal
- **Exit Code 1**: Erreur
- **Exit Code 130**: Arrêt par Ctrl+C (signal SIGINT)
- Les processus avec `isBackground: true` se détachent du terminal parent

## Historique

- **25/02/2026**: Processus fantôme PID 12336 occupait le port 3000
  - Cause: Tests avec `isBackground: true`
  - Solution: `Stop-Process -Id 12336 -Force`
