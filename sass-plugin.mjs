import path from 'node:path';
import * as sass from 'sass';

const silentDeprecations = ['import', 'global-builtin', 'if-function', 'color-functions', 'slash-div'];
const normalizePath = (value) => path.resolve(value).replaceAll('\\', '/');

export function createSassPlugin(root, style = 'expanded') {
  const sourceFile = path.join(root, 'src', 'styles', 'main.scss');
  const virtualCssFile = normalizePath(path.join(root, 'src', 'styles', 'main.compiled.css'));

  return {
    name: 'fiduciaire-scss-in-memory',
    enforce: 'pre',

    resolveId(source, importer) {
      if (!importer || !source.endsWith('.scss')) return null;
      const resolved = path.resolve(path.dirname(importer.split('?')[0]), source);
      return normalizePath(resolved) === normalizePath(sourceFile) ? virtualCssFile : null;
    },

    load(id) {
      if (normalizePath(id.split('?')[0]) !== virtualCssFile) return null;
      this.addWatchFile(sourceFile);
      return sass.compile(sourceFile, {
        loadPaths: [path.join(root, 'node_modules')],
        style,
        silenceDeprecations: silentDeprecations,
      }).css;
    },
  };
}
