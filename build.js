// 用法：npm install --no-save @babel/standalone@7.23.2 && node build.js
// 把 src/products/*.jsx（成品區，依檔名順序）插入 src/app.jsx，編譯後放進 src/template.html，輸出 index.html
const fs = require('fs');
const Babel = require('@babel/standalone');
const read = f => fs.readFileSync(__dirname + '/src/' + f, 'utf8');
const app = read('app.jsx');
if (!app.includes('/*__PRODUCTS__*/')) throw new Error('app.jsx is missing the PRODUCTS marker');
const products = fs.readdirSync(__dirname + '/src/products').filter(f => f.endsWith('.jsx')).sort().map(f => read('products/' + f)).join('\n');
const jsx = app.replace('/*__PRODUCTS__*/', () => products);
const { code } = Babel.transform(jsx, { presets: [['react', { runtime: 'classic' }]], generatorOpts: { jsescOption: { minimal: true } } });
if (code.includes('</script')) throw new Error('compiled code contains </script');
const tpl = read('template.html');
fs.writeFileSync(__dirname + '/index.html', tpl.replace('/*__APP__*/', () => code));
console.log('index.html built');
