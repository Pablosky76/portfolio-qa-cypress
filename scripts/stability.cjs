// Compare independent, complete runs only. A changed outcome is a lead, not a diagnosis.
const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const assert=require('node:assert/strict');
const {inventory,reconcile}=require('./inventory.cjs');
const {fingerprint}=require('./site-fingerprint.cjs');
function compare(dirs){
  assert.ok(dirs.length>=2,'Indica dos o más carpetas descomprimidas de la etapa full');
  const ids=new Set(),rows=inventory();
  let reference;
  const runs=dirs.map(dir=>{
    const read=path=>JSON.parse(readFileSync(join(dir,path)));
    const b=read('qa-evidence/site-before.json'),a=read('qa-evidence/site-after.json');
    assert.equal(b.stage,'full');
    for(const entry of [b,a]){
      assert.equal(fingerprint(entry.resources),entry.fingerprint);
      const key=[entry.qa,entry.site,entry.tree,entry.fingerprint,entry.platform,entry.arch,entry.node,entry.chrome];
      assert.ok(key.every(Boolean),'Entorno incompleto');
      reference??=key;
      assert.deepEqual(key,reference,'No mezclar versiones o entornos');
    }
    const identity=[b.run,b.attempt,b.started].join('/');
    assert.ok(!ids.has(identity),'Informe repetido');
    ids.add(identity);
    return reconcile(rows,[read('cypress/reports/html/index.json')]);
  });
  const result=rows.map(({id},i)=>{
    const states=runs.map(run=>run[i].state);
    return {id,states,variable:states.includes('failed')&&states.includes('passed'),
      incomplete:states.some(s=>!['passed','failed'].includes(s))};
  });
  return {reference,runs:ids.size,candidates:result.filter(r=>r.variable),incomplete:result.filter(r=>r.incomplete)};
}
if(require.main===module)console.log(JSON.stringify(compare(process.argv.slice(2)),null,2));
