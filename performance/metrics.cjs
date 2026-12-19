const round=x=>Math.round(x*100)/100;
function distribution(values){
  const sorted=values.filter(Number.isFinite).sort((a,b)=>a-b);
  if(!sorted.length)return null;
  return Object.fromEntries([50,95,99].map(q=>['p'+q,round(sorted[Math.ceil(sorted.length*q/100)-1])]));
}
function windowStats(samples){
  const gaps=samples.slice(1).map(([time],i)=>time-samples[i][0]);
  const elapsed=samples.at(-1)[0]-samples[0][0];
  if(!gaps.length||elapsed<=0)throw Error('Ventana insuficiente');
  return {frames:samples.length,ms:round(elapsed),fps:round(gaps.length*1000/elapsed),
    frameMs:distribution(gaps),over50ms:gaps.filter(d=>d>50).length,
    draws:distribution(samples.map(a=>a[1])),quality:[...new Set(samples.map(a=>a[2]))],
    heapMiB:distribution(samples.map(a=>a[3]==null?null:a[3]/2**20))};
}
function summarize(samples){
  const width=Math.min(60000,(samples.at(-1)[0]-samples[0][0])/2);
  const first=windowStats(samples.filter(a=>a[0]-samples[0][0]<=width));
  const last=windowStats(samples.filter(a=>samples.at(-1)[0]-a[0]<=width));
  return {all:windowStats(samples),first,last,deltaFpsPct:round((last.fps/first.fps-1)*100)};
}
module.exports={summarize,windowStats,distribution};
