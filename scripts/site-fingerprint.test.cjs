const test=require('node:test'),assert=require('node:assert/strict');
const {fingerprint,verify,collect,paths}=require('./site-fingerprint.cjs');
test('la referencia es independiente del orden y cambia si cambia un recurso',()=>{const a=[{path:'/a',sha256:'1'},{path:'/b',sha256:'2'}];assert.equal(fingerprint(a),fingerprint([...a].reverse()));assert.notEqual(fingerprint(a),fingerprint([{...a[0],sha256:'3'},a[1]]))});
test('una versión distinta falla de forma explícita',()=>{assert.doesNotThrow(()=>verify('abc','abc'));assert.throws(()=>verify('abc','def'),/contenido del sitio cambió/)});
test('un recurso inaccesible invalida la referencia, sin omitirlo',async()=>{await assert.rejects(collect('https://example.invalid',async()=>({ok:false,status:503})),/HTTP 503/)});
test('la lectura incluye todos los recursos declarados y solicita evitar caché',async()=>{let requests=0;const result=await collect('https://example.invalid',async(url,options)=>{requests++;assert.equal(options.cache,'no-store');assert.ok(url.searchParams.has('qa'));return{ok:true,arrayBuffer:async()=>new TextEncoder().encode(url.pathname).buffer}});assert.equal(requests,paths.length);assert.equal(new Set(result.map(r=>r.path)).size,paths.length);assert.ok(result.every(r=>/^[a-f0-9]{64}$/.test(r.sha256)))});

test('la huella cambia al variar la configuración del mundo o el archivo de los créditos', async () => {
  async function measure(settings, credits) {
    const files = {'/experience-settings.js': settings, '/audio/legacy-source.zip': credits};
    return collect('https://example.invalid', async ({pathname}) => ({
      ok: true,
      arrayBuffer: async () => new TextEncoder().encode(files[pathname] ?? pathname).buffer,
    }));
  }
  const baseline = fingerprint(await measure('ajustes iniciales', 'créditos iniciales'));
  assert.notEqual(fingerprint(await measure('ajustes revisados', 'créditos iniciales')), baseline);
  assert.notEqual(fingerprint(await measure('ajustes iniciales', 'créditos revisados')), baseline);
});

test('la huella AURA incorpora las imágenes y fuentes del folio', async () => {
  async function readEdition(image) {
    const files = { '/': '<link rel="stylesheet" href="folio.css">', '/archivo-920.webp': image };
    return collect('https://example.invalid', async ({ pathname }) => ({
      ok: true,
      arrayBuffer: async () => new TextEncoder().encode(files[pathname] ?? pathname).buffer
    }));
  }
  const baseline = await readEdition('imagen original');
  const resources = new Set(baseline.map(resource => resource.path));
  assert.ok(resources.has('/folio.css'));
  assert.ok(resources.has('/archivo-552.webp'));
  assert.ok(resources.has('/fonts/instrument-serif.woff2'));
  assert.notEqual(fingerprint(baseline), fingerprint(await readEdition('imagen revisada')));
});

test('la huella del reino incluye las mallas, el render compatible y el motor', async () => {
  async function measure(elf) {
    const files = {
      '/app.js': "import {buildDistrict} from './realm-district.js'",
      '/realm-elf.js': elf,
    };
    return collect('https://example.invalid', async ({pathname}) => ({
      ok: true,
      arrayBuffer: async () => new TextEncoder().encode(files[pathname] ?? pathname).buffer,
    }));
  }
  const world = await measure('malla inicial');
  assert.ok(world.some(({path}) => path === '/realm-mount.js'));
  assert.ok(world.some(({path}) => path === '/software-renderer.js'));
  assert.ok(world.some(({path}) => path === '/vendor/three.module.js'));
  assert.notEqual(fingerprint(world), fingerprint(await measure('malla revisada')));
});

test('la huella HTML ignora solo los identificadores variables de Cloudflare', () => {
  const {stableBytes}=require('./site-fingerprint.cjs');
  const html=(ray,time,title='Portfolio')=>`<h1>${title}</h1><script>window.__CF$cv$params={r:'${ray}',t:'${time}'};var u='/cdn-cgi/challenge-platform/scripts/jsd/main.js?ray=${ray}'</script>`;
  const clean=(value)=>stableBytes('/',Buffer.from(value)).toString();
  assert.equal(clean(html('abc123','AAA=')),clean(html('def456','BBB=')));
  assert.notEqual(clean(html('abc123','AAA=')),clean(html('def456','BBB=','Otro título')));
  assert.equal(stableBytes('/app.js',Buffer.from(html('abc123','AAA='))).toString(),html('abc123','AAA='));
});

test('la huella cambia al cambiar el módulo de rótulos cuando el sitio lo importa', async () => {
  async function measure(labels) {
    const files = {
      '/app.js': "import {paintRealmLabels} from './realm-labels.js'",
      '/realm-labels.js': labels,
    };
    return collect('https://example.invalid', async ({pathname}) => ({
      ok: true,
      arrayBuffer: async () => new TextEncoder().encode(files[pathname] ?? pathname).buffer,
    }));
  }
  const baseline = await measure('rótulos iniciales');
  assert.ok(baseline.some(({path}) => path === '/realm-labels.js'));
  assert.notEqual(fingerprint(baseline), fingerprint(await measure('colocación revisada')));
});

test('el mapa y las mallas del distrito forman parte de la versión publicada', async () => {
  const snapshot = value => collect('https://example.invalid', async ({pathname}) => ({
    ok: true, arrayBuffer: async () => Buffer.from(pathname === '/app.js' ? './realm-map.js' :
      pathname === '/models/retratos/model.bin' ? value : pathname)
  }));
  const files = await snapshot('a');
  for (const resource of ['/distrito.webp','/distrito-960.webp','/realm-map.js','/models/montura-felina/model.gltf'])
    assert.ok(files.some(({path}) => path === resource), resource);
  assert.notEqual(fingerprint(files), fingerprint(await snapshot('b')));
});

test('las capturas y el resumen forman parte de la huella de la ficha con evidencias', async () => {
  const snapshot = (html, image) => collect('https://example.invalid', async ({pathname}) => ({
    ok: true, arrayBuffer: async () => Buffer.from(pathname === '/proyecto.html' ? html :
      pathname === '/evidencias/github-actions-17.png' ? image : pathname)
  }));
  const section = '<section id="evidencias">';
  const initial = await snapshot(section, 'original');
  assert.equal(initial.filter(file => file.path.startsWith('/evidencias/')).length, 4);
  assert.notEqual(fingerprint(initial), fingerprint(await snapshot(section, 'actualizada')));
  assert.equal((await snapshot('', '')).length, initial.length - 4);
});
