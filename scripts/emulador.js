// Levanta el emulador de Firebase Storage.
// Si no hay Java en el PATH, intenta usar el que trae Android Studio.
import { spawn, spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import path from 'node:path'
import process from 'node:process'

const env = { ...process.env }

const hayJava = spawnSync('java', ['-version'], { shell: true }).status === 0
if (!hayJava) {
  const jbr = path.join('C:/', 'Program Files', 'Android', 'Android Studio', 'jbr', 'bin')
  if (existsSync(jbr)) {
    env.PATH = jbr + path.delimiter + (env.PATH || env.Path || '')
    console.log('Usando el Java de Android Studio')
  } else {
    console.error('No se encontró Java. Instala el JDK 17 o Android Studio.')
    process.exit(1)
  }
}

spawn('npx', ['-y', 'firebase-tools@13.29.1', 'emulators:start', '--only', 'storage'], {
  stdio: 'inherit',
  shell: true,
  env,
})
