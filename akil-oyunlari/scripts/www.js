// Uygulamanın dosyalarını Capacitor'un okuduğu www/ klasörüne kopyalar.
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),out=path.join(root,'www');
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out);
for(const f of ['index.html','manifest.json','icon.svg','sorular.js','js'])  // paketler/ uygulamaya gömülmez, internetten iner
  fs.cpSync(path.join(root,f),path.join(out,f),{recursive:true});
console.log('www/ hazır');
