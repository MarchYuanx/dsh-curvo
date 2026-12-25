import { build } from 'esbuild'
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
const root = fileURLToPath(new URL('../', import.meta.url))
const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'))
const notice = '// Generated from src/ by npm run build. Do not edit directly.'
const options = {
  absWorkingDir: root,
  bundle: true,
  write: false,
  target: 'es2022',
  charset: 'utf8',
  legalComments: 'none',
  logLevel: 'silent',
}
const host = await build({
  ...options,
  entryPoints: ['src/host/index.js'],
  platform: 'node',
  format: 'esm',
  banner: { js: notice },
})
// DSH supplies React through the lazy factory's require, not a second runtime.
const client = await build({
  ...options,
  entryPoints: ['src/client/index.js'],
  platform: 'browser',
  format: 'cjs',
  loader: { '.css': 'text' },
  external: ['react'],
  define: { CURVO_VERSION: JSON.stringify(pkg.version) },
  banner: {
    js: `${notice}\nwindow.__ModuleLoader__.load({id:${JSON.stringify(pkg.name)},factory(require){\nconst module={exports:{}};`,
  },
  footer: { js: 'return module.exports.default;\n}});' },
})
for (const [file, result] of [
  ['index.js', host],
  ['client.js', client],
]) {
  const dest = new URL('../' + file, import.meta.url)
  if (process.argv.includes('--check')) {
    if ((await readFile(dest, 'utf8')).replaceAll('\r\n', '\n') !== result.outputFiles[0].text)
      throw Error(`${file} is stale. Run npm run build.`)
  } else await writeFile(dest, result.outputFiles[0].contents)
}
