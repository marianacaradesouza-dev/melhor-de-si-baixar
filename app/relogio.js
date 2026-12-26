/* ---------- Relógio: passos, sono e batimentos pela Conexão Saúde ---------- */
// O que vem do relógio fica só neste celular: não entra na sincronização nem no backup.
const REL_LS = 'msw_relogio';

const REL_DESENHOS = {
  redondo: '<path d="M24 17l2-12h12l2 12M24 47l2 12h12l2-12"/><circle cx="32" cy="32" r="17"/><path d="M32 24v8l5 4M51 29v6"/>',
  quadrado: '<path d="M24 14l2-9h12l2 9M24 50l2 9h12l2-9"/><rect x="17" y="14" width="30" height="36" rx="9"/><path d="M32 24v8l5 4M50 27v7"/>',
  pulseira: '<path d="M27 14V5h10v9M27 50v9h10v-9"/><rect x="23" y="14" width="18" height="36" rx="9"/><path d="M28 28h8M28 34h5"/>'
};
const RELOGIOS = [
  ['sam', 'Samsung', 'Samsung Health', [['Galaxy Watch7', 'redondo'], ['Galaxy Watch Ultra', 'quadrado'], ['Galaxy Watch6', 'redondo'], ['Galaxy Fit3', 'pulseira']]],
  ['xia', 'Xiaomi / Redmi', 'Mi Fitness', [['Xiaomi Watch S4', 'redondo'], ['Redmi Watch 5', 'quadrado'], ['Smart Band 9', 'pulseira']]],
  ['ama', 'Amazfit', 'Zepp', [['Amazfit Bip 6', 'quadrado'], ['Amazfit Active 2', 'redondo'], ['Amazfit GTR 4', 'redondo']]],
  ['gar', 'Garmin', 'Garmin Connect', [['Forerunner 165', 'redondo'], ['Venu 3', 'redondo'], ['Vivoactive 5', 'redondo']]],
  ['fit', 'Fitbit / Pixel', 'Fitbit', [['Pixel Watch 3', 'redondo'], ['Versa 4', 'quadrado'], ['Charge 6', 'pulseira']]],
  ['hua', 'Huawei', 'Huawei Health', [['Watch GT 5', 'redondo'], ['Band 10', 'pulseira']]]
];
const relDesenho = (d, n) => `<svg width="${n}" height="${n}" viewBox="0 0 64 64" fill="none" stroke="var(--acc)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${REL_DESENHOS[d]}</svg>`;

/* ----- o que o Android entrega ----- */
const relNativo = () => !!(window.MSApp && MSApp.saude);
const relDados = () => lerJson(localStorage.getItem(REL_LS), {});
const relLigado = () => (relDados().permissoes || []).length > 0;
const relEscolhido = () => { const [marca, modelo] = String(cfg('relogio')).split('|'); return { marca, modelo }; };
const relSituacao = () => relNativo() ? MSApp.saudeSituacao() : '';
let relPedidoEm = 0, relPediu = false;
/* lê de novo se a última leitura já tem um minuto (ou se for obrigatório) */
function relLer(forcar, pediu) {
  if (!relNativo() || !CONTAS.liberada()) return;
  const m = relEscolhido().marca;
  // quem nunca mexeu no relógio não tem nada lido
  if (!pediu && !(relLigado() || (m && m !== 'nao'))) return;
  if (!forcar && Date.now() - relPedidoEm < 60000) return;
  relPedidoEm = Date.now();
  MSApp.saude(8);
}
window.MSSaudePediu = () => { relPediu = true; relLer(true, true); };
window.MSSaude = r => {
  if (!CONTAS.liberada() || !r) return;
  const pediu = relPediu; relPediu = false;
  if (r.erro) { if (pediu) toast('Não consegui ler a Conexão Saúde'); return; }
  const antes = localStorage.getItem(REL_LS);
  const agora = JSON.stringify({ permissoes: r.permissoes || [], dias: r.dias || {} });
  if (antes !== agora) localStorage.setItem(REL_LS, agora);
  const marcou = relMarcar();
  if (marcou) toast(marcou === 1 ? 'Hábito marcado pelos passos 👟' : marcou + ' dias marcados pelos passos 👟');
  if (pediu) toast(relLigado() ? 'Relógio conectado ✓' : 'Sem permissão. Toque em Permissões pra liberar.');
  if (antes !== agora || marcou || pediu) redesenhar();
};

/* ----- hábito que marca sozinho pelos passos ----- */
function relMeta(id) {
  const [meta, desde] = String(cfg('passos|' + id)).split('|');
  return +meta > 0 ? { meta: +meta, desde: desde || today() } : null;
}
// só marca dia sem registro nenhum: o que foi marcado ou desmarcado na mão fica como está
function relMarcar() {
  const dias = relDados().dias || {};
  let n = 0;
  for (const h of habitosAtivos()) {
    const r = relMeta(h.id);
    if (!r) continue;
    for (const [ds, x] of Object.entries(dias)) {
      if (ds < r.desde || ds > today() || !(x.passos >= r.meta) || !doDia(h, ds) || acha('Habitos_Registro', ds + '|' + h.id)) continue;
      marcarHabito(h.id, ds, true);
      n++;
    }
  }
  return n;
}
const relNum = n => Number(n).toLocaleString('pt-BR');
const relHoras = min => min > 0 ? Math.floor(min / 60) + 'h' + pad(min % 60) : '—';

function relHabitoHoje(id) {
  const r = relMeta(id);
  if (!r) return '';
  relLer();
  const passos = ((relDados().dias || {})[today()] || {}).passos;
  const resto = passos === undefined ? (relLigado() ? 'Sem leitura de passos hoje ainda.' : 'Conecte o relógio pra contar.')
    : passos >= r.meta ? 'Meta de hoje batida 👏' : `Faltam ${relNum(r.meta - passos)} passos.`;
  return `<div class="card rel-hoje"><div class="xs mut">HOJE</div><div><b>${passos === undefined ? '—' : relNum(passos)}</b> <span class="mut sm">de ${relNum(r.meta)} passos</span></div>
  <div class="rel-barra"><i style="width:${Math.min(100, Math.round((passos || 0) / r.meta * 100))}%"></i></div><div class="sm mut">${resto}</div></div>`;
}
function relHabitoAuto(id) {
  const r = relMeta(id);
  return `<div class="lbl">Marcar sozinho</div><div class="card">
  <label class="row rel-liga"><span class="sp">Pelos passos do relógio</span><input type="checkbox" data-on="relAuto" data-id="${e(id)}" ${r ? 'checked' : ''}></label>
  ${r ? `<div class="row rel-meta"><button class="ibtn" data-act="relMeta" data-id="${e(id)}" data-n="-500" aria-label="Diminuir meta">−</button><div class="sp"><b>${relNum(r.meta)}</b><div class="xs mut">meta de passos por dia</div></div><button class="ibtn" data-act="relMeta" data-id="${e(id)}" data-n="500" aria-label="Aumentar meta">+</button></div>` : ''}
  <p class="xs mut" style="margin:10px 0 0">Só no app instalado, com o relógio ligado à Conexão Saúde. Ele marca quando você abre o app. Tocar no dia continua marcando ou desmarcando na mão.</p>
  ${r && !relLigado() ? '<a class="btn ghost full" style="margin-top:12px" href="#/saude/relogio">Conectar relógio</a>' : ''}</div>`;
}

/* ----- telas ----- */
function abaRelogio(sub) {
  const { marca } = relEscolhido();
  if (sub === 'marcas') return relTelaMarcas();
  if (sub === 'sono' || (!sub && marca === 'nao' && !relLigado())) return relTelaSono();
  const escolha = RELOGIOS.find(r => r[0] === sub);
  if (escolha) return relTelaModelos(escolha);
  if (relNativo() && relLigado()) return relTelaDados();
  const salvo = RELOGIOS.find(r => r[0] === marca);
  return salvo ? relTelaModelos(salvo) : relTelaMarcas();
}
const relVoltar = (hash, txt) => `<a class="rel-voltar" href="#/${hash}">‹ ${txt}</a>`;
function relAvisoSite() {
  if (relNativo()) return '';
  if (window.MSApp) return '<div class="card sm">Pra conectar o relógio, atualize o app: Menu ☰ › Atualizar app.</div>';
  return '<div class="card sm">Pelo site você pode ver os relógios. Para conectar, use o app no Android.<a class="btn full" style="margin-top:12px" href="../baixar.html">Baixar app</a></div>';
}
function relTelaMarcas() {
  const lista = modoDe('rel') === 'lista';
  return `<h2 class="disp">Qual é o seu relógio?</h2><p class="sm mut" style="margin:4px 0 12px">Passos, sono e batimentos, pela Conexão Saúde.</p>
  ${relNativo() ? '' : relAvisoSite()}${modoBt('rel')}
  <div class="rel-itens ${lista ? '' : 'quad'}">${RELOGIOS.map(([id, nome, app]) => `<a class="card rel-item" href="#/saude/relogio/${id}">${relDesenho('redondo', lista ? 48 : 72)}
    <span class="sp"><b>${e(nome)}</b><small>${id === 'hua' ? 'precisa de um app extra' : e(app)}</small></span>${lista ? '<span class="mut">›</span>' : ''}</a>`).join('')}</div>
  <button class="btn ghost full" data-act="relNaoTenho">Não tenho relógio</button>`;
}
function relTelaModelos([id, nome, app, modelos]) {
  const lista = modoDe('relm') === 'lista';
  const { marca, modelo } = relEscolhido();
  const eu = marca === id ? modelo : '';
  const item = (m, d) => `<button class="card rel-item ${eu === m ? 'on' : ''}" data-act="relModelo" data-marca="${id}" data-v="${e(m)}">${d ? relDesenho(d, lista ? 40 : 72) : ''}<span class="sp"><b>${e(m)}</b></span></button>`;
  return `${relVoltar('saude/relogio/marcas', 'Trocar marca')}<h2 class="disp">${e(nome)}</h2>${modoBt('relm')}
  <div class="rel-itens ${lista ? '' : 'quad'}">${modelos.map(([m, d]) => item(m, d)).join('')}${item('Outro modelo', '')}</div>
  ${eu ? relPassos(eu, app, id) : '<p class="sm mut" style="text-align:center">Toque no seu modelo pra ver como conectar.</p>'}`;
}
function relPassos(modelo, app, id) {
  const sit = relSituacao();
  let botao = '';
  if (sit === 'nao') botao = '<p class="sm" style="margin:10px 0 0">Este celular não tem a Conexão Saúde (precisa de Android 9 ou mais novo).</p>';
  else if (sit === 'instalar') botao = '<button class="btn full" data-act="relInstalar">Instalar a Conexão Saúde</button>';
  else if (sit === 'sim') botao = relLigado() ? '<a class="btn full" href="#/saude/relogio">Conectado ✓ · ver meus dados</a>'
    : '<button class="btn full" data-act="relConectar">Conectar</button><button class="btn ghost full" style="margin-top:8px" data-act="relAjustes">Permissões</button>';
  return `<div class="card rel-passos" id="relPassos"><b>${e(modelo)}</b><ol>
    <li>Abra o app <b>${e(app)}</b> e sincronize o relógio.</li>
    <li>${id === 'hua' ? 'Instale o <b>Health Sync</b> para passar os dados à Conexão Saúde.' : `No ${e(app)}, ative a <b>Conexão Saúde</b>.`}</li>
    <li>Volte ao app Melhor de Si e toque em <b>Conectar</b>.</li></ol>
    ${relNativo() ? '<p class="xs mut">O que o app lê do relógio fica só no seu celular.</p>' + botao : relAvisoSite()}</div>`;
}
function relTelaDados() {
  relLer();
  const { permissoes = [], dias = {} } = relDados();
  const hoje = today(), h = dias[hoje] || {};
  const noite = h.sono ? h : {};
  const semana = [...Array(7)].map((_, i) => addDays(hoje, -i));
  const falta = ['passos', 'sono', 'batimentos'].filter(p => !permissoes.includes(p));
  const nada = !Object.keys(dias).length;
  const { marca, modelo } = relEscolhido();
  return `<div class="row" style="margin-bottom:12px"><div class="sp"><h2 class="disp">${e(modelo && marca !== 'nao' ? modelo : 'Meu relógio')}</h2><div class="sm mut">Conectado pela Conexão Saúde ✓</div></div>
    <button class="btn sm ghost" data-act="relAtualizar">Atualizar</button></div>
  <div class="stats"><div><b>${h.passos === undefined ? '—' : relNum(h.passos)}</b><span>passos hoje</span></div>
    <div><b>${relHoras(noite.sono)}</b><span>sono da noite</span></div>
    <div><b>${h.bpm || '—'}</b><span>batimentos (média)</span></div></div>
  ${noite.dormiu || h.bpmMin ? `<div class="card sm">${noite.dormiu ? `<div>😴 Dormiu às <b>${e(noite.dormiu)}</b> e acordou às <b>${e(noite.acordou)}</b></div>` : ''}${h.bpmMin ? `<div>❤️ Hoje os batimentos foram de <b>${h.bpmMin}</b> a <b>${h.bpmMax}</b> por minuto</div>` : ''}</div>` : ''}
  ${nada ? '<div class="card sm">Ainda não chegou nada. Abra o app do relógio, sincronize e confira se a Conexão Saúde está ligada nele.</div>' : `<div class="lbl">Últimos 7 dias</div><div class="card list">${semana.map(ds => {
    const x = dias[ds] || {};
    return `<div class="li"><span class="sp">${ds === hoje ? 'Hoje' : e(DOWL[DOW[parse(ds).getDay()]].slice(0, 3)) + ' ' + dm(ds)}</span><span class="rel-col">${x.passos === undefined ? '—' : relNum(x.passos)}<small>passos</small></span><span class="rel-col">${relHoras(x.sono)}<small>sono</small></span><span class="rel-col">${x.bpm || '—'}<small>bpm</small></span></div>`;
  }).join('')}</div>`}
  ${falta.length ? `<p class="sm mut">Sem permissão pra ler: ${falta.join(', ')}. Toque em Permissões.</p>` : ''}
  <div class="row" style="gap:10px"><a class="btn ghost sp" href="#/saude/relogio/marcas">Trocar relógio</a><button class="btn ghost sp" data-act="relAjustes">Permissões</button></div>`;
}
const relMinutos = (dormiu, acordou) => {
  const m = t => { const [h, mi] = String(t).split(':').map(Number); return h * 60 + mi; };
  return (m(acordou) - m(dormiu) + 1440) % 1440;
};
function relTelaSono() {
  const hoje = today();
  const [dormiu, acordou] = String(cfg('sono|' + hoje) || '23:00|05:00').split('|');
  const anotados = [...Array(7)].map((_, i) => addDays(hoje, -i)).filter(ds => cfg('sono|' + ds));
  return `${relVoltar('saude/relogio/marcas', 'Tenho relógio')}<h2 class="disp">Meu sono</h2>
  <form class="card" onsubmit="return false" id="fSono"><label class="row"><span class="sp">Dormi às</span><input type="time" name="dormiu" value="${e(dormiu)}" style="width:130px" required></label>
  <label class="row" style="margin-top:10px"><span class="sp">Acordei às</span><input type="time" name="acordou" value="${e(acordou)}" style="width:130px" required></label>
  <button class="btn full" style="margin-top:14px" data-act="relSono">Salvar a noite de hoje</button></form>
  ${anotados.length ? `<div class="lbl">Últimos dias</div><div class="card list">${anotados.map(ds => {
    const [a, b] = String(cfg('sono|' + ds)).split('|');
    return `<div class="li"><span class="sp">${ds === hoje ? 'Hoje' : dm(ds)}</span><span class="mut sm">${e(a)} → ${e(b)}</span><b>${relHoras(relMinutos(a, b))}</b></div>`;
  }).join('')}</div>` : ''}`;
}

const RELOGIO_ACT = {
  relModelo: d => {
    setCfg('relogio', d.marca + '|' + d.v); render();
    const c = $('#relPassos'); if (c) c.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  },
  relNaoTenho: () => { setCfg('relogio', 'nao|'); location.hash = '#/saude/relogio/sono'; },
  relConectar: () => MSApp.saudeConectar(),
  relAjustes: () => MSApp.saudeAjustes(),
  relInstalar: () => MSApp.saudeInstalar(),
  relAtualizar: () => { relLer(true); toast('Lendo o relógio…'); },
  relMeta: d => {
    const r = relMeta(d.id); if (!r) return;
    setCfg('passos|' + d.id, Math.min(50000, Math.max(500, r.meta + +d.n)) + '|' + r.desde);
    relMarcar(); render();
  },
  relSono: () => {
    const f = Object.fromEntries(new FormData($('#fSono')));
    if (!f.dormiu || !f.acordou) return toast('Preencha os dois horários');
    setCfg('sono|' + today(), f.dormiu + '|' + f.acordou); render(); toast('Sono anotado 😴');
  }
};
const RELOGIO_ON = {
  relAuto: (d, el) => {
    setCfg('passos|' + d.id, el.checked ? '8000|' + today() : '');
    if (el.checked) { relLer(true); relMarcar(); }
    el.blur(); render();
  }
};
