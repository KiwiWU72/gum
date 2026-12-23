// 用法：npm install --no-save @babel/standalone@7.23.2 && node build.js
// 把 src/app.jsx 編譯後放進 src/template.html，輸出 index.html
const fs = require('fs');
const Babel = require('@babel/standalone');
const jsx = fs.readFileSync(__dirname + '/src/app.jsx', 'utf8');
const { code } = Babel.transform(jsx, { presets: [['react', { runtime: 'classic' }]], generatorOpts: { jsescOption: { minimal: true } } });
if (code.includes('</script')) throw new Error('compiled code contains </script');
const tpl = fs.readFileSync(__dirname + '/src/template.html', 'utf8');
fs.writeFileSync(__dirname + '/index.html', tpl.replace('/*__APP__*/', () => code));
console.log('index.html built');
