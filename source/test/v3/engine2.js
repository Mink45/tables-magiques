const fs=require('fs');const { launch } = require('../agent1/lib.js');
(async () => {
  const { browser, page, errs } = await launch();
  let src = fs.readFileSync('/home/user/game/src/js/engine.js','utf8').replace('lastT = t;','lastT = t; window.__t = t;');
  await page.addScriptTag({content:src});
  const res = await page.evaluate(() => {
    const out={}; const ALL=[0,1,2,3,4,5,6,7,8,9,10];
    Store.newProfile('T', { hair: 'roux', skin: 'dore', outfit: 'lavande', acc: 'aucun' });
    for (const order of ['hasard','erreurs']) for (const [name,tables] of Object.entries({all:ALL,two:[3,7],three:[2,5,9],zot:[0,1,10],one:[6],ten:[2,3,4,5,6,7,8,9,10,1]})) {
      const p=Store.current(); const tc={}; let same=0,tot=0, noTable=0, short=0; 
      for(let g=0;g<400;g++){ p.facts={}; const pk=Engine.makePicker(p,{tables,order,count:20}); let last=null; const counts={};
        for(let i=0;i<20;i++){ window.__t=undefined; const q=pk.next(); tot++; const t=window.__t; if(t===undefined){noTable++;continue;} if(t!==q.a&&t!==q.b)noTable++; counts[t]=(counts[t]||0)+1; tc[t]=(tc[t]||0)+1; if(t===last&&tables.length>1)same++; last=t; Engine.record(p,q.a,q.b,Math.random()<.8,2000);}
        // evenness inside one game of 20 for 'all': each table max-min
      }
      out[order+'/'+name]={same,noTable,tc:Object.fromEntries(Object.entries(tc).map(([k,v])=>[k,+(v/tot*100).toFixed(1)]))};
    }
    return out;});
  for (const [k,v] of Object.entries(res)) console.log(k,JSON.stringify(v));
  console.log(errs.join('\n')||'no errors'); await browser.close();})();
