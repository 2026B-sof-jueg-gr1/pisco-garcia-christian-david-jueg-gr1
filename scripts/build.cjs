/* Empaqueta únicamente archivos usados por el juego actual. No incluye .git ni borradores. */
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),out=path.join(root,'dist');
fs.mkdirSync(out,{recursive:true});
const copy=(from,to)=>{fs.mkdirSync(path.dirname(to),{recursive:true});fs.copyFileSync(from,to);};
for(const file of ['index.html','landing.css','landing.js','.nojekyll','docs/TALLER.md'])copy(path.join(root,file),path.join(out,'web',file));
const files=['index.html','delivery.css','src/loader.js','src/delivery.js','src/delivery-rules.js','src/campaign.js','src/driving.js','src/delivery-art.js','vendor/phaser.min.js','vendor/PHASER-LICENSE.md','assets/reparto.svg'];
for(const file of files){const from=path.join(root,'mi-primer-juego',file);copy(from,path.join(out,'web/mi-primer-juego',file));copy(from,path.join(out,'itch',file));}
const itchIndex=path.join(out,'itch/index.html');fs.writeFileSync(itchIndex,fs.readFileSync(itchIndex,'utf8').replace('<a href="../">WEB ↗</a>',''));
console.log('Listos dist/web (GitHub Pages) y dist/itch (juego HTML5).');
