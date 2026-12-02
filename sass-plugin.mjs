import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as sass from 'sass';

const silentDeprecations = ['import', 'global-builtin', 'if-function', 'color-functions', 'slash-div'];
const normalizePath = (value) => path.resolve(value).replaceAll('\\', '/');

export function createSassPlugin(root, style = 'expanded') {
  const stylesDir = path.join(root, 'src', 'styles');
  const sourceEntries = new Map(['main', 'fiscalite', 'comptabilite', 'audit', 'creation-entreprise'].map((entry) => [
    normalizePath(path.join(stylesDir, `${entry}.scss`)),
    normalizePath(path.join(stylesDir, `${entry}.compiled.css`)),
  ]));
  const virtualEntries = new Map([...sourceEntries].map(([source, virtual]) => [virtual, source]));

  return {
    name: 'fiduciaire-scss-in-memory',
    enforce: 'pre',

    resolveId(source, importer) {
      const cleanSource = source.split('?')[0];
      if (!cleanSource.endsWith('.scss')) return null;
      const candidates = [path.resolve(root, 'src', cleanSource)];
      if (importer) candidates.push(path.resolve(path.dirname(importer.split('?')[0]), cleanSource));
      if (path.isAbsolute(cleanSource)) candidates.push(path.resolve(cleanSource));
      return candidates.map((candidate) => sourceEntries.get(normalizePath(candidate))).find(Boolean) ?? null;
    },

    load(id) {
      const sourceFile = virtualEntries.get(normalizePath(id.split('?')[0]));
      if (!sourceFile) return null;
      const result = sass.compile(sourceFile, {
        loadPaths: [path.join(root, 'node_modules')],
        style,
        silenceDeprecations: silentDeprecations,
      });

      // Sass partials are compiled in memory, so Vite cannot discover their
      // dependencies from a normal CSS import. Watch local stylesheets too.
      for (const url of result.loadedUrls) {
        if (url.protocol !== 'file:') continue;
        const file = fileURLToPath(url);
        const relative = path.relative(stylesDir, file);
        if (relative === '' || (!relative.startsWith('..') && !path.isAbsolute(relative))) {
          this.addWatchFile(file);
        }
      }

      return result.css;
    },
  };
}
