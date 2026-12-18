const test=require('node:test');
const assert=require('node:assert/strict');
const {reconcile}=require('./inventory.cjs');
const {distribution,windowStats}=require('../performance/metrics.cjs');
const row={id:'X-01',title:'X-01 · caso',file:'x'};
const report=(opts={})=>({results:[{file:'x',suites:[{tests:[{title:row.title,state:'passed',...opts}]}]}]});
test('un resultado ausente, pendiente o saltado no cuenta como aprobado',()=>{
  assert.equal(reconcile([row],[])[0].state,'absent');
  assert.equal(reconcile([row],[report({pending:true})])[0].state,'pending');
  assert.equal(reconcile([row],[report({skipped:true})])[0].state,'skipped');
});
test('el cruce rechaza repeticiones e identidades distintas',()=>{
  assert.throws(()=>reconcile([row],[report(),report()]));
  assert.throws(()=>reconcile([row],[report({title:'X-01 · distinto'})]));
  assert.throws(()=>reconcile([],[report()]));
});
test('los FPS usan intervalos, el percentil conserva pausas y lo desconocido queda nulo',()=>{
  const stats=windowStats([[0,null,'auto',null],[10,null,'auto',null],[100,null,'auto',null]]);
  assert.equal(stats.fps,20);
  assert.equal(stats.over50ms,1);
  assert.deepEqual(stats.frameMs,{p50:10,p95:90,p99:90});
  assert.equal(stats.heapMiB,null);
  assert.equal(distribution([]),null);
});
