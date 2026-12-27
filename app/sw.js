// M.S – Melhor de Si · deixa o app abrir sem internet
const VERSAO = 'msw-v85';
const ARQUIVOS = ['./', 'index.html', 'style.css', 'contas.js', 'relogio.js', 'frases.js', 'nativo.js', 'app.js', 'caveira.js', 'treinos.js', 'assistente.js', 'caveira/abdominal.gif', 'caveira/bicicleta.gif', 'caveira/completo.gif', 'caveira/cranio.png', 'caveira/tronco.png', 'caveira/parada.jpg', 'fundos/foto-amazonia.jpg', 'fundos/foto-rio.jpg', 'fundos/foto-estrada.jpg', 'fundos/foto-palmeira.jpg', 'fundos/foto-neblina.jpg', 'fundos/foto-arvore.jpg', 'fundos/foto-estrelas.jpg', 'fundos/foto-cidade.jpg', 'fundos/foto-chuva-estrada.jpg', 'fundos/foto-chuva-mata.jpg', 'fundos/foto-chuva-gotas.jpg', 'fundos/foto-chuva-guarda.jpg', 'rotina.js', 'processos.js', 'pilares.js', 'agenda.js', 'lembretes.js', 'estudos-curso.js', 'estudos-s2.js', 'estudos-s3.js', 'estudos-s4.js', 'estudos-s5.js', 'estudos-s6.js', 'estudos-s7.js', 'estudos-s8.js', 'estudos-s9.js', 'estudos-s10.js', 'estudos-ps.js', 'estudos-ps-anim.js', 'estudos-ps-anim2.js', 'estudos-ps-anim3.js', 'estudos-ps-cena.js', 'estudos-arte.js', 'estudos.js', 'projetos.js', 'metas.js', 'analises.js', 'manifest-ouro.webmanifest', 'icon-ouro-192.png', 'icon-ouro-512.png', 'icon-ouro-maskable.png', 'manifest-up.webmanifest', 'icon-up-192.png', 'icon-up-512.png', 'icon-up-maskable.png', 'manifest-enf.webmanifest', 'icon-enf-192.png', 'icon-enf-512.png', 'icon-enf-maskable.png', 'manifest-classica.webmanifest', 'icon-classica-192.png', 'icon-classica-512.png', 'icon-classica-maskable.png', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable.png', 'fundos/viagem.jpg', 'fundos/dinheiro.jpg', 'fundos/familia.jpg', 'fundos/cachorro.jpg', 'fundos/parque.jpg', 'fundos/aniversario.jpg', 'fundos/casa.jpg', 'fundos/carro.jpg', 'fundos/estudo.jpg', 'fundos/casamento.jpg', 'fundos/namorada.jpg', 'fundos/treino.jpg', 'fundos/leitura.jpg', 'fundos/podcast.jpg', 'fundos/praia.jpg', 'fundos/musica.jpg', 'fundos/tecnologia.jpg', 'fundos/arte.jpg', 'fundos/moto.jpg', 'fundos/presente.jpg'];

self.addEventListener('install', ev => {
  ev.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', ev => {
  ev.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('msw-') && k !== VERSAO && k !== 'msw-fontes' && k !== 'msw-img').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', ev => {
  const req = ev.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // fontes do Google: guarda depois da primeira vez
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    ev.respondWith(caches.open('msw-fontes').then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      try { const r = await fetch(req); c.put(req, r.clone()); return r; } catch (err) { return new Response('', { status: 504 }); }
    }));
    return;
  }

  // a planilha (Apps Script) nunca passa pelo cache
  if (url.origin !== location.origin) return;

  // arquivos do app: responde na hora com o que tem guardado e atualiza por trás
  ev.respondWith(caches.open(VERSAO).then(async c => {
    const hit = await c.match(req, { ignoreSearch: true });
    const rede = fetch(req, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => null);
    if (hit) { ev.waitUntil(rede); return hit; }
    const r = await rede;
    return r || c.match('index.html');
  }));
});
