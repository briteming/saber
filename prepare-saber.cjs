const fs = require('node:fs');

// Saber 0.10 predates Vue's package exports map; Vue still exports package.json.
const config = require.resolve('saber/lib/webpack/webpack.config.js');
const source = fs.readFileSync(config, 'utf8');
const oldImport = "require.resolve('vue/package')";
const newImport = "require.resolve('vue/package.json')";

if (source.includes(oldImport)) {
  fs.writeFileSync(config, source.replace(oldImport, newImport));
} else if (!source.includes(newImport)) {
  throw new Error('The Saber webpack config changed; check its Vue package import.');
}
