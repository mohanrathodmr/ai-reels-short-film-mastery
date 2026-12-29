import {mkdirSync,readdirSync,readFileSync,writeFileSync,copyFileSync,rmSync} from 'node:fs';
rmSync('dist',{recursive:true,force:true});
mkdirSync('dist/assets',{recursive:true});
copyFileSync('index.html','dist/index.html');copyFileSync('payment-demo.html','dist/payment-demo.html');
for(const f of readdirSync('assets-src')){
  if(!f.endsWith('.b64')) continue;
  const name=f.slice(0,-4);
  writeFileSync('dist/assets/'+name,Buffer.from(readFileSync('assets-src/'+f,'utf8').trim(),'base64'));
}
console.log('built dist with',readdirSync('dist/assets').length,'assets');
