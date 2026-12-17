const {createHash}=require('node:crypto');
const fs=require('node:fs');
const paths = [
  '/', '/perfil.html', '/proyecto.html', '/app.js', '/bootstrap.js', '/profile.js',
  '/style.css', '/experience.css', '/welcome.css', '/realm-preview.jpg', '/profile-page.css',
  '/project-page.css', '/accessibility.css', '/inventory.js', '/inventory-data.js',
  '/inventory-controls.js', '/inventory.css', '/dialog-focus.js', '/readability.js',
  '/frame-loop.js', '/physics-world.js', '/scene-physics.js', '/adventure-state.js',
  '/visit-state.js', '/experience-settings.js', '/resource-policy.js', '/performance-policy.js',
  '/characters.js', '/realm-data.js', '/realm-architecture.js', '/archive-decor.js',
  '/ambient-score.js', '/audio/fantasy-orchestral-theme.mp3', '/audio/CREDITS.txt',
  '/audio/CC0-1.0.txt', '/audio/music-license.json', '/audio/legacy-source.zip',
  '/cv-pablo-gutierrez-mata.pdf',
];
const folioPaths = [
  '/folio.css',
  '/folio-icon.svg',
  '/archivo-552.webp',
  '/archivo-920.webp',
  '/realm-capture.webp',
  '/fonts/instrument-serif.woff2',
  '/fonts/instrument-serif-italic.woff2',
  '/fonts/OFL-Instrument-Serif.txt'
];
const evidencePaths = [
  '/evidencias/cypress-mov08-15.png',
  '/evidencias/mochawesome-mov08-17.png',
  '/evidencias/github-actions-17.png',
  '/evidencias/evidencia-mov08.json'
];
const realmPaths = [
  '/realm-district.js',
  '/realm-light.js',
  '/realm-batches.js',
  '/realm-masonry.js',
  '/realm-paint.js',
  '/realm-elf.js',
  '/realm-mount.js',
  '/software-renderer.js',
  '/vendor/three.module.js',
  '/vendor/THREE-LICENSE.txt'
];
const districtPaths = [
  '/legal.html',
  '/game-storage.js',
  '/archivo-1380.webp',
  '/distrito-960.webp',
  '/distrito.webp',
  '/models/elfo-protagonista/albedo.jpg',
  '/models/elfo-protagonista/hero.jpg',
  '/models/elfo-protagonista/hero.png',
  '/models/elfo-protagonista/luz.png',
  '/models/elfo-protagonista/model.bin',
  '/models/elfo-protagonista/model.gltf',
  '/models/elfo-protagonista/relieve.jpg',
  '/models/elfo-protagonista/rugosidad-metal.jpg',
  '/models/montura-felina/albedo.jpg',
  '/models/montura-felina/model.bin',
  '/models/montura-felina/model.gltf',
  '/models/montura-felina/relieve.jpg',
  '/models/montura-felina/rugosidad-metal.jpg',
  '/models/retratos/archivist.jpg',
  '/models/retratos/archivist.png',
  '/models/retratos/captain.jpg',
  '/models/retratos/captain.png',
  '/models/retratos/guard.jpg',
  '/models/retratos/guard.png',
  '/models/retratos/keeper.jpg',
  '/models/retratos/keeper.png',
  '/models/retratos/luz.png',
  '/models/retratos/model.bin',
  '/models/retratos/model.gltf',
  '/realm-camera.js',
  '/realm-heads.js',
  '/realm-imported-elf.js',
  '/realm-imported-mount.js',
  '/realm-map.js',
  '/realm-models.js',
  '/realm-npc.js',
  '/realm-shortcuts.js',
  '/vendor/loaders/GLTFLoader.js',
  '/vendor/utils/BufferGeometryUtils.js',
];
// Cloudflare añade identificadores por petición; el resto del HTML se conserva.
function stableBytes(path, bytes) {
  if (!['/', '/perfil.html', '/proyecto.html', '/legal.html'].includes(path)) return bytes;
  return Buffer.from(bytes.toString('utf8')
    .replace(/(window\.__CF\$cv\$params=\{r:')[a-f0-9]+(',t:')[A-Za-z0-9+/=]+('\})/g, '$1<ray>$2<time>$3')
    .replace(/(\/cdn-cgi\/challenge-platform\/scripts\/jsd\/main\.js\?ray=)[a-f0-9]+/g, '$1<ray>'));
}
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
function fingerprint(resources){return hash(JSON.stringify([...resources].sort((a,b)=>a.path.localeCompare(b.path))));}
function verify(actual,expected){if(expected&&actual!==expected)throw Error('El contenido del sitio cambió o no coincide con la referencia. No atribuir los resultados a una versión estable.');}
async function collect(base, fetchResource = fetch) {
  const deadline = AbortSignal.timeout(60000);
  async function read(path) {
    const url = new URL(path, base);
    url.searchParams.set('qa', Date.now().toString());
    const response = await fetchResource(url, {
      cache: 'no-store',
      signal: AbortSignal.any([deadline, AbortSignal.timeout(20000)])
    });
    if (!response.ok) throw Error(`No se pudo leer ${path}: HTTP ${response.status}`);
    return stableBytes(path, Buffer.from(await response.arrayBuffer()));
  }

  const portada = await read('/');
  const resources = [{ path: '/', sha256: hash(portada) }];
  // La edición AURA declara esta hoja y sirve las imágenes y fuentes del folio.
  const variants = portada.includes('href="folio.css"') ? folioPaths : [];
  let illustrated = false;
  let worldUsesNewModules = false;
  let worldUsesLabelPlacement = false;
  for (const path of [...paths.slice(1), ...variants]) {
    const bytes = await read(path);
    if (path === '/proyecto.html' && bytes.includes('id="evidencias"')) {
      for (const asset of evidencePaths) resources.push({path: asset, sha256: hash(await read(asset))});
    }
    if (path === '/app.js') {
      illustrated = bytes.includes('./realm-map.js');
      worldUsesNewModules = bytes.includes('./realm-district.js');
      worldUsesLabelPlacement = bytes.includes('./realm-labels.js');
    }
    resources.push({ path, sha256: hash(bytes) });
  }
  if (worldUsesNewModules) {
    for (const path of realmPaths) resources.push({ path, sha256: hash(await read(path)) });
  }
  if (worldUsesLabelPlacement) {
    const path = '/realm-labels.js';
    resources.push({path, sha256: hash(await read(path))});
  }
  if (illustrated) {
    for (let i=0; i<districtPaths.length; i+=5) {
      const group = districtPaths.slice(i,i+5);
      resources.push(...await Promise.all(group.map(async path => ({path,sha256:hash(await read(path))}))));
    }
  }
  return resources;
}
async function main(){const phase=process.argv[2];if(!['before','after'].includes(phase))throw Error('Usa before o after');const base=process.env.CYPRESS_BASE_URL||'https://portfolio-3d-9mtr.vercel.app';const resources=await collect(base),value=fingerprint(resources);fs.mkdirSync('qa-evidence',{recursive:true});fs.writeFileSync(`qa-evidence/site-${phase}.json`,JSON.stringify({base,checkedAt:new Date().toISOString(),qaCommit:process.env.GITHUB_SHA||null,fingerprint:value,resources},null,2)+'\n');verify(value,process.env.EXPECTED_SITE_FINGERPRINT);if(process.env.GITHUB_OUTPUT)fs.appendFileSync(process.env.GITHUB_OUTPUT,`fingerprint=${value}\n`);console.log(`Referencia del sitio (${phase}): ${value}`);}
module.exports={fingerprint,verify,collect,paths,stableBytes};
if(require.main===module)main().catch(error=>{console.error(error.message);process.exitCode=1});
