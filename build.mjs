import {mkdirSync,readdirSync,readFileSync,writeFileSync,copyFileSync,rmSync} from 'node:fs';
rmSync('dist',{recursive:true,force:true});
mkdirSync('dist/assets',{recursive:true});
copyFileSync('index.html','dist/index.html');copyFileSync('payment-demo.html','dist/payment-demo.html');
// Private paid content must never be deployed to the public sales site:
// lesson videos, Prompt Book / Templates PDFs, and clean (non-preview)
// character-sheet images stay local only. Buyers get access privately after payment.
const isPrivate=(name)=>
  /^lesson-.*\.mp4$/i.test(name) ||
  /\.pdf$/i.test(name) ||
  /^img-(31|32|33|34|35|36|37|38)\.webp$/i.test(name);
let skipped=0;
for(const f of readdirSync('assets-src')){
  if(!f.endsWith('.b64')) continue;
  const name=f.slice(0,-4);
  if(isPrivate(name)){skipped++;continue;}
  writeFileSync('dist/assets/'+name,Buffer.from(readFileSync('assets-src/'+f,'utf8').trim(),'base64'));
}
console.log('built dist with',readdirSync('dist/assets').length,'public assets; skipped',skipped,'private assets');
