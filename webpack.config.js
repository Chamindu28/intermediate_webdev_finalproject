const path = require('node:path');
const fs = require('node:fs');
const { Compilation, sources } = require('webpack');

module.exports = {
  mode: 'production',
  entry: './src/script.js',
  output: {
    filename: 'main.js',
    path: path.resolve(__dirname, 'dist'),
    clean: true
  },
  plugins: [{
    apply(compiler) {
      compiler.hooks.thisCompilation.tap('StaticAssets', (compilation) => {
        compilation.hooks.processAssets.tap(
          { name: 'StaticAssets', stage: Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL },
          () => {
            for (const filename of ['index.html', 'style.css', 'favicon.ico']) {
              let content = fs.readFileSync(path.join(__dirname, 'src', filename));
              if (filename === 'index.html') {
                content = content.toString('utf8').replace('./script.js', './main.js');
              }
              compilation.emitAsset(filename, new sources.RawSource(content));
            }
          }
        );
      });
    }
  }]
};
