const fs = require('node:fs');
const assert = require('node:assert/strict');
const ts = require('typescript');
const {scripts} = require('../package.json');

function selection(name, files) {
  const pattern = scripts[name]?.match(/--spec '([^']+)'/);
  assert.ok(pattern, name);
  const selected = pattern[1].split(',');
  for (const f of selected) assert.ok(files.includes(f), name+' desconocido '+f);
  return selected;
}

function inventory() {
  const root = 'cypress/e2e';
  const files = fs.readdirSync(root,{recursive:true}).filter(f=>/\.cy\.[jt]sx?$/.test(f))
    .map(f=>root+'/'+f.replaceAll('\\','/')).sort();
  const plan = fs.readFileSync('docs/plan-de-pruebas.md','utf8');
  const documented = [...plan.matchAll(/\(\.\.\/(cypress\/[^)]+)\) \| ([A-Z]+-\d+) \| (.+) \|/g)];
  const rows = [], bodies = new Map();
  const smoke = selection('test:smoke',files);
  const batches = [1,2,3].map(n=>selection('test:tanda'+n,files));
  assert.deepEqual(batches.flat().sort(),files,'Los lotes deben cubrir cada archivo una vez');
  for(const [name,command] of Object.entries(scripts)){
    if(command.includes("--spec '") && !command.includes('*')) selection(name,files);
  }
  for(const file of files) {
    const source = ts.createSourceFile(file,fs.readFileSync(file,'utf8'),ts.ScriptTarget.Latest,true);
    assert.equal(source.parseDiagnostics.length,0,file);
    function visit(node) {
      if(ts.isCallExpression(node)){
        const callee=node.expression.getText(source);
        assert.ok(!/^(it|describe|context|specify|test)\.(skip|only)$|^x(it|describe|context)$/.test(callee),file+' '+callee);
        if(['it','specify','test'].includes(callee)){
          const [name,fn]=node.arguments;
          assert.ok(ts.isStringLiteralLike(name) && fn?.body, 'Caso sin título literal o sin cuerpo en '+file);
          const title=name.text, id=title.split(' · ')[0];
          const doc=documented.find(d=>d[2]===id);
          assert.equal(doc?.[1],file,id);
          const code = fn.body.getText(source);
          const previous=bodies.get(code);
          bodies.set(code,id);
          rows.push({id,title,file,smoke:smoke.includes(file),batch:1+batches.findIndex(b=>b.includes(file)),
            sameBody:previous ?? null, titleMatches:doc[3]===title.slice(id.length+3)});
        }
      }
      ts.forEachChild(node,visit);
    }
    visit(source);
  }
  assert.deepEqual(rows.map(r=>r.id).sort(),documented.map(d=>d[2]).sort());
  assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);
  assert.equal(rows.filter(r=>r.smoke).length,8);
  assert.equal(rows.length,134,'Revisar el alcance y el plan antes de modificar el inventario');
  return rows;
}

function reconcile(rows, reports) {
  const found = new Map();
  function walk(suite,file){
    for(const test of suite.tests ?? []){
      if(test.isHook)continue;
      const id=test.title.split(' · ')[0];
      assert.ok(!found.has(id),'Resultado duplicado '+id);
      found.set(id,{file,title:test.title,state:test.skipped?'skipped':test.pending?'pending':test.state,ms:test.duration});
    }
    for(const child of suite.suites ?? [])walk(child,file);
  }
  for(const report of reports)for(const spec of report.results) walk(spec,spec.file.replaceAll('\\','/'));
  const all=rows.map(row=>{
    const real=found.get(row.id);
    if(!real)return {...row,state:'absent'};
    assert.equal(real.file,row.file);
    assert.equal(real.title,row.title);
    found.delete(row.id);
    return {...row,...real};
  });
  assert.equal(found.size,0,'Resultados ajenos al inventario');
  return all;
}
module.exports={inventory,reconcile};
if(require.main===module){
  const rows=inventory();
  const paths=process.argv.slice(2);
  assert.ok(paths.length,'Indica uno o varios informes index.json');
  const result=reconcile(rows,paths.map(p=>JSON.parse(fs.readFileSync(p))));
  console.log(JSON.stringify(result,null,2));
  if(result.some(r=>r.state!=='passed'))process.exitCode=1;
}
