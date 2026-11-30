// Copia el build de vite (dist) a la carpeta www del proyecto cordova
import { cpSync, rmSync, existsSync } from 'node:fs'
import process from 'node:process'

const origen = 'dist'
const destino = 'cordova/www'

if (!existsSync(origen)) {
  console.error('Primero ejecuta "npm run build"')
  process.exit(1)
}

rmSync(destino, { recursive: true, force: true })
cpSync(origen, destino, { recursive: true })
console.log('Build copiado a cordova/www')
