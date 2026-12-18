const rows = require('./inventory.cjs').inventory();
console.log(rows.length+' IDs únicos, '+rows.filter(r=>r.smoke).length+' de smoke. Tandas',
  [1,2,3].map(n=>rows.filter(r=>r.batch===n).length));
