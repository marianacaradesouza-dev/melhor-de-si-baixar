'use strict';
/* =========================================================
   M.S – Melhor de Si · app
   Dados ficam no celular (funciona offline) e sincronizam
   com a planilha do Google Drive quando tiver internet.
   ========================================================= */

const VIVID = ['#FF4D5E', '#FFB703', '#3A86FF', '#B388FF', '#06D6A0', '#FF6FB5', '#FF8A3D', '#8E8A86'];
const KEYS = {
  Config: ['chave'], Perfil: ['campo'],
  Habitos: ['id'], Habitos_Registro: ['data', 'habito_id'],
  Projetos: ['id'], Projetos_Itens: ['id'], Projetos_Checks: ['data', 'projeto_id', 'item'],
  Fin_Lancamentos: ['id'], Fin_Categorias: ['nome'], Fin_Cartoes: ['nome'],
  Fin_Recorrentes: ['id'], Fin_Caixinhas: ['id'],
  Treinos: ['id'], Treino_Exercicios: ['id'], Treino_Registro: ['data', 'treino_id', 'exercicio_id', 'serie'],
  Medidas: ['data'], Refeicoes_Plano: ['id'], Refeicoes_Registro: ['data', 'refeicao_id'],
  Frases: ['id'], Fundos: ['id']
};
const DOW = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];
const DOWL = { dom: 'Domingo', seg: 'Segunda', ter: 'Terça', qua: 'Quarta', qui: 'Quinta', sex: 'Sexta', sab: 'Sábado' };
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const EMOJIS = ['💀', '🎯', '🔥', '⭐', '👑', '🏆', '💰', '💵', '🪙', '🏦', '💳', '📈', '📉', '📊', '💹', '🚀', '💼', '🧾', '🏠', '🏡', '🚗', '🏍️', '🚲', '✈️', '🧳', '🗺️', '🏖️', '⛰️', '🌊', '🌳', '🌱', '🌸', '🌙', '🌞', '🌈', '⚡', '💧', '🍎', '🥗', '🍳', '☕', '🏋️', '💪', '🏃', '🚴', '🏊', '🥊', '⚽', '🧘', '😴', '🧠', '❤️', '💍', '👨‍👩‍👧', '👶', '🐶', '🐱', '🐾', '🦉', '🦁', '🐺', '🦅', '📚', '📖', '🎓', '✍️', '📝', '📅', '⏰', '💡', '🔒', '🔑', '💻', '📱', '🎮', '🎬', '🎥', '📷', '🎙️', '🎧', '🎵', '🎸', '🎨', '🎭', '🧵', '🛠️', '🔧', '⚙️', '🚒', '🚓', '⚖️', '🩺', '🙏', '✝️', '📿', '🕯️', '🎁', '🎉', '🗡️', '🛡️', '☠️', '🏁', '🧭'];
const STATUS = { ativo: 'Ativo', pausado: 'Pausado' };
const TIPOS = { projeto: ['Projeto', 'Projetos', 'O que você está criando.'], meta: ['Meta', 'Metas', 'O que você quer alcançar.'] };
const TEMAS = [['disciplina', 'Disciplina'], ['coragem', 'Coragem'], ['recomeco', 'Recomeço'], ['reconhecimento', 'Reconhecimento'], ['autoestima', 'Autoestima'], ['amor', 'Amor'], ['sabedoria', 'Sabedoria'], ['biblia', 'Bíblia'], ['gratidao', 'Gratidão'], ['anime', 'Anime'], ['superacao', 'Superação'], ['motivacao', 'Motivação']];
const nomeTema = id => (TEMAS.find(t => t[0] === id) || [0, id])[1];
const SIMBOLOS = [['🎂', 'Aniversário'], ['🎉', 'Festa'], ['📓', 'Prova'], ['🌱', 'Parque'], ['⭐', 'Observatório'], ['✈️', 'Viagem'], ['🏆', 'Conquista'], ['🎓', 'Formatura']];
const MODELOS = {
  desafio: { nome: 'Desafio', emoji: '🔥', desc: 'Um compromisso diário (ex.: 30 dias): check, sequência, tarefas e reflexões.', secoes: [['meta', 'Tarefas', true], ['nota', 'Reflexões', false]] },
  conteudo: { nome: 'Conteúdo', emoji: '🎙️', desc: 'Pra podcast, canal ou rede social: episódios, ideias e tarefas.', secoes: [['episodio', 'Episódios', true], ['ideia', 'Ideias', false], ['tarefa', 'Tarefas', true]] },
  escrita: { nome: 'Escrita', emoji: '✍️', desc: 'Pra escrever um livro ou roteiro: capítulos, personagens e notas.', secoes: [['capitulo', 'Capítulos', true], ['personagem', 'Personagens', false], ['nota', 'Notas', false]] },
  branco: { nome: 'Simples', emoji: '📄', desc: 'Só tarefas e notas.', secoes: [['tarefa', 'Tarefas', true], ['nota', 'Notas', false]] }
};
const PALETAS = {
  cronicas: ['Crônicas', '#0B0A0B', '#A3263A', '#D9C3A0'],
  noite: ['Noite', '#0A0D14', '#3A5BD9', '#C9D4F2'],
  oliva: ['Oliva', '#0D0F0A', '#6B7A2E', '#E3D9B5'],
  rosa: ['Rosé', '#120A0E', '#C2417A', '#F3D1DC']
};
const FOTOS = [['foto-amazonia', 'Amazônia', 'Mata'], ['foto-rio', 'Rio na mata', 'Mata'], ['foto-estrada', 'Estrada', 'Mata'], ['foto-palmeira', 'Palmeira', 'Mata'], ['foto-neblina', 'Neblina', 'Mata'],
  ['foto-arvore', 'Via Láctea', 'Céu'], ['foto-estrelas', 'Céu estrelado', 'Céu'], ['foto-cidade', 'Cidade', 'Cidade'],
  ['foto-chuva-estrada', 'Estrada molhada', 'Chuva'], ['foto-chuva-mata', 'Mata molhada', 'Chuva'], ['foto-chuva-gotas', 'Gotas', 'Chuva'], ['foto-chuva-guarda', 'Guarda-chuva', 'Chuva']];
const BRILHOS = [[100, 'Uau'], [65, 'Equilíbrio'], [35, 'Reconstrução']];

/* ---------- utilidades ---------- */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const e = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const B = v => v === true || v === 'TRUE' || v === 'true' || v === 1 || v === '1';
const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const pad = n => String(n).padStart(2, '0');
const ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const today = () => ymd(new Date());
const parse = s => { const [y, m, d] = String(s).slice(0, 10).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1); };
const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return ymd(d); };
const addMonths = (s, n) => {
  const d = parse(s); const dia = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() + n);
  const ult = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(); d.setDate(Math.min(dia, ult)); return ymd(d);
};
const mesAdd = (m, n) => addMonths(m + '-01', n).slice(0, 7);
const mesNome = m => MESES[+m.slice(5, 7) - 1] + ' ' + m.slice(0, 4);
const dm = s => s ? s.slice(8, 10) + '/' + s.slice(5, 7) : '';
const dataLonga = s => { const d = parse(s); return DOWL[DOW[d.getDay()]] + ', ' + d.getDate() + ' de ' + MESES[d.getMonth()]; };
// um formatador só: criar um a cada valor deixava as telas de dinheiro lentas
const REAIS = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const brl = v => REAIS.format(Number(v || 0));
const num = s => {
  if (typeof s === 'number') return s;
  s = String(s ?? '').trim();
  // a planilha às vezes devolve um número como data (3 volta como 1900-01-02)
  const serie = s.match(/^(1899-12-3\d|1900-0[1-4]-\d\d)/); if (serie) return Math.round((Date.parse(serie[1]) - Date.UTC(1899, 11, 30)) / 864e5);
  s = s.replace(/\s|R\$/g, '');
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  return parseFloat(s) || 0;
};
const hash = s => { let h = 5381; for (const c of String(s)) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0; return h; };
const tint = (c, a = '26') => /^#[0-9a-f]{6}$/i.test(c || '') ? c + a : 'rgba(255,255,255,.06)';
const corDe = s => VIVID[hash(s) % VIVID.length];
function toast(msg) {
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t); setTimeout(() => t.remove(), 2600);
}

/* ---------- banco local ---------- */
const LS = 'msw_db_v1', LSC = 'msw_conn';
let DB = carregar();
function carregar() {
  try { const d = JSON.parse(localStorage.getItem(LS)); if (d && d.t) { d.outbox = d.outbox || []; d.meta = d.meta || {}; return d; } } catch (err) { }
  return { t: {}, outbox: [], meta: {}, agenda: [] };
}
let salvouVez = 0; // muda a cada gravação: quem copia os dados só trabalha quando ele muda
function salvar() {
  salvouVez++;
  try { localStorage.setItem(LS, JSON.stringify(DB)); } catch (err) { toast('A memória do navegador encheu. Faça um backup.'); }
}
const T = n => DB.t[n] || (DB.t[n] = []);
const keyOf = (n, r) => KEYS[n].map(f => String(r[f] ?? '')).join('|');
const acha = (n, k) => T(n).find(r => keyOf(n, r) === k);
function put(n, row) {
  const k = keyOf(n, row);
  const arr = T(n);
  const i = arr.findIndex(r => keyOf(n, r) === k);
  const novo = i >= 0 ? Object.assign({}, arr[i], row) : Object.assign({}, row);
  if (i >= 0) arr[i] = novo; else arr.push(novo);
  fila(n, novo, false);
  salvar(); agendarSync();
  return novo;
}
function apaga(n, row) {
  const k = keyOf(n, row);
  DB.t[n] = T(n).filter(r => keyOf(n, r) !== k);
  fila(n, row, true);
  salvar(); agendarSync();
}
function fila(n, row, del) {
  const k = keyOf(n, row);
  const velho = DB.outbox.find(o => o.t === n && o.k === k);
  const r = Object.assign({}, row);
  if (velho && velho.row && velho.row._upload && !del) r._upload = velho.row._upload;
  DB.outbox = DB.outbox.filter(o => o !== velho);
  DB.outbox.push({ t: n, k, row: del ? KEYS[n].reduce((o, f) => (o[f] = row[f], o), {}) : r, del });
}
function aplicaLocal(o) {
  const arr = T(o.t);
  const i = arr.findIndex(r => keyOf(o.t, r) === o.k);
  if (o.del) { if (i >= 0) arr.splice(i, 1); return; }
  const r = Object.assign({}, o.row); delete r._upload;
  if (i >= 0) arr[i] = Object.assign({}, arr[i], r); else arr.push(r);
}
const cfg = k => { const r = acha('Config', k); return r ? r.valor : ''; };
const setCfg = (k, v) => put('Config', { chave: k, valor: v });
const pf = k => { const r = acha('Perfil', k); return r ? r.valor : ''; };
const setPf = (k, v) => put('Perfil', { campo: k, valor: v });

/* ---------- sincronização ---------- */
const conn = () => { try { return JSON.parse(localStorage.getItem(LSC)) || {}; } catch (err) { return {}; } };
let sincronizando = false, sincronizou = false, timerSync = null, renderPendente = false;
function agendarSync() { clearTimeout(timerSync); timerSync = setTimeout(sync, 1500); statusSync(); }
async function sync() {
  if (CONTAS.ativo()) return CONTAS.sync();
  const c = conn();
  if (!c.url || !c.k || sincronizando) { statusSync(); return; }
  if (!navigator.onLine) { statusSync(); return; }
  sincronizando = true; statusSync();
  const enviados = DB.outbox.slice();
  try {
    const res = await fetch(c.url, {
      method: 'POST',
      body: JSON.stringify({ k: c.k, disp: (navigator.userAgent.match(/\(([^;)]+)/) || [])[1] || 'app', ops: enviados.map(o => ({ t: o.t, row: o.row, del: o.del })) })
    });
    const j = await res.json();
    if (!j.ok) throw new Error(j.erro === 'chave' ? 'Chave errada' : (j.erro || 'Erro'));
    const set = new Set(enviados);
    DB.outbox = DB.outbox.filter(o => !set.has(o));
    if (j.imagens) for (const [id, drive] of Object.entries(j.imagens)) await copiaImg('local:' + id, 'drive:' + drive);
    DB.t = j.dados || DB.t;
    DB.agenda = j.agenda || DB.agenda || [];
    DB.outbox.forEach(aplicaLocal);
    DB.meta.ultima = Date.now(); DB.meta.erro = ''; sincronizou = true;
    salvar();
    manutencao();
    sincronizando = false;
    redesenhar();
  } catch (err) {
    DB.meta.erro = String(err.message || err); salvar();
    sincronizando = false;
  }
  statusSync();
}
function statusSync() {
  const c = conn(); let cls = '', txt = 'salvo';
  const n = DB.outbox.length;
  if (!c.url && !CONTAS.ativo()) { cls = 'off'; txt = 'só no celular'; }
  else if (sincronizando) { cls = 'wait'; txt = 'sinc…'; }
  else if (!navigator.onLine) { cls = 'off'; txt = n ? `offline · ${n} na fila` : 'offline'; }
  else if (DB.meta.erro) { cls = 'err'; txt = 'erro na sync ⓘ'; }
  else if (n) { cls = 'wait'; txt = `${n} na fila`; }
  $$('.sync').forEach(el => { el.className = 'sync ' + cls; el.innerHTML = `<i></i>${txt}`; if (cls === 'err') el.dataset.act = 'verErro'; else delete el.dataset.act; });
}
function redesenhar() {
  if (/^#\/(aula|nota)\//.test(location.hash)) return;
  if ($('.sheet.show') || (document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))) { renderPendente = true; return; }
  if (Date.now() < trocaFim) { setTimeout(redesenhar, trocaFim - Date.now() + 20); return; }
  if (telaIgual()) { statusSync(); return; }
  render();
}
let ultimaTela = '';
function telaIgual() {
  if (MODO || CONTAS.portao()) return false;
  const [r, a, b] = location.hash.replace(/^#\/?/, '').split('/');
  return (VIEWS[r] || vInicio)(a ? decodeURIComponent(a) : a, b) === ultimaTela;
}

/* ---------- imagens (ficam no cache do celular + Drive) ---------- */
const IMGC = 'msw-img', imgMem = {};
const temCache = () => 'caches' in window;
const imgKey = ref => '/__img/' + encodeURIComponent(ref);
async function imgUrl(ref) {
  if (!ref) return '';
  if (/^(https?:|data:)/.test(ref)) return ref;
  if (imgMem[ref]) return imgMem[ref];
  if (!temCache()) return '';
  const c = await caches.open(IMGC);
  let r = await c.match(imgKey(ref));
  if (!r && ref.startsWith('drive:')) {
    const cn = conn();
    if (!cn.url || !navigator.onLine) return '';
    try {
      const j = await (await fetch(cn.url + '?acao=img&k=' + encodeURIComponent(cn.k) + '&id=' + encodeURIComponent(ref.slice(6)))).json();
      if (j.ok && j.data) { await c.put(imgKey(ref), new Response(await (await fetch(j.data)).blob())); r = await c.match(imgKey(ref)); }
    } catch (err) { return ''; }
  }
  if (!r) return '';
  imgMem[ref] = URL.createObjectURL(await r.blob());
  return imgMem[ref];
}
async function copiaImg(de, para) {
  if (!temCache()) return;
  const c = await caches.open(IMGC); const r = await c.match(imgKey(de));
  if (r) { await c.put(imgKey(para), r.clone()); if (imgMem[de]) imgMem[para] = imgMem[de]; }
}
// foto que já carregou fica na memória, e na próxima troca de tela aparece na hora
const QUENTES = new Map();
function esquentar(u) {
  if (u && !QUENTES.has(u)) { const i = new Image(); i.src = u; if (i.decode) i.decode().catch(() => { }); QUENTES.set(u, i); }
  return u;
}
function hidratar() {
  $$('[data-autor]').forEach(async el => {
    const u = esquentar(await fotoAutor(el.dataset.autor)); if (!u) return;
    el.style.backgroundImage = `url("${u}")`; el.parentElement.classList.add('com-foto');
  });
  $$('[data-foto-fundo]').forEach(async el => {
    const u = esquentar(await imgUrl(el.dataset.fotoFundo)); if (u) el.style.backgroundImage = `linear-gradient(180deg,rgba(10,9,10,.05) 20%,rgba(10,9,10,.88) 88%),url("${u}")`;
  });
  $$('[data-img]').forEach(async el => {
    const u = esquentar(await imgUrl(el.dataset.img)); if (!u) return;
    if (el.tagName === 'IMG') el.src = u; else el.style.backgroundImage = `url("${u}")`;
  });
}
async function lerImagem(file, max = 1280) {
  const bmp = await createImageBitmap(file);
  const s = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const cv = document.createElement('canvas');
  cv.width = Math.round(bmp.width * s); cv.height = Math.round(bmp.height * s);
  cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height);
  const data = cv.toDataURL('image/jpeg', 0.82);
  const id = uid('i'), ref = 'local:' + id;
  if (temCache()) { const c = await caches.open(IMGC); await c.put(imgKey(ref), new Response(await (await fetch(data)).blob())); }
  return { id, ref, data };
}
function putImg(n, row, campo, img) {
  row[campo] = img.ref;
  const r = put(n, row);
  const op = DB.outbox[DB.outbox.length - 1];
  op.row = Object.assign({}, op.row, { _upload: { campo, id: img.id, data: img.data } });
  salvar();
  return r;
}

/* ---------- tema ---------- */
const fundoApp = () => { const f = cfg('fundo'); return FOTOS.some(x => x[0] === f) || T('Fundos').some(x => x.id === f) ? f : 'foto-arvore'; };
function aplicarTema() {
  const s = document.documentElement.style;
  const ouro = visualAtual() === 'ouro';
  s.setProperty('--bg', ouro ? '#060503' : cfg('cor_fundo') || '#0B0A0B');
  s.setProperty('--pri', ouro ? '#8A6A12' : cfg('cor_principal') || '#A3263A');
  s.setProperty('--acc', ouro ? '#FFD166' : cfg('cor_destaque') || '#D9C3A0');
  document.body.classList.toggle('ouro', ouro);
  s.setProperty('--dim', String((num(cfg('escurecer_fundo')) || 0) / 100));
  const meta = $('meta[name=theme-color]'); if (meta) meta.content = cfg('cor_fundo') || '#0B0A0B';
  aplicarIcone();
  const bg = $('#bg'); if (!bg) return;
  const f = ouro ? 'estrelas' : fundoApp();
  bg.className = ''; bg.removeAttribute('style');
  const foto = FOTOS.find(x => x[0] === f);
  const row = (foto && { valor: `fundos/${f}.jpg` }) || T('Fundos').find(x => x.id === f);
  const v = row ? row.valor : 'estrelas';
  fundoLegivel(v);
  if (v === 'estrelas') bg.className = 'stars';
  else if (/^(#|linear|radial)/.test(v)) bg.style.background = v;
  else if (v.startsWith('fundos/')) bg.style.backgroundImage = `url("${v}")`;
  else { imgUrl(v).then(u => { if (u) bg.style.backgroundImage = `url("${u}")`; }); }
}

/* ---------- regras ---------- */
const habitosAtivos = () => T('Habitos').filter(h => B(h.ativo) || h.ativo === '').sort((a, b) => num(a.ordem) - num(b.ordem));
const lerJson = (v, padrao) => { try { return JSON.parse(v) || padrao; } catch (err) { return padrao; } };
const macro = id => lerJson(id ? cfg('macro|' + id) : '', {});
const mexeu = pid => { if (pid) { const k = 'mex|' + today() + '|' + pid; if (!cfg(k)) setCfg(k, '1'); } };
// o imprevisto do hábito e o do item da Rotina ligado a ele são o mesmo
function impIds(id) {
  const itens = rotGuardados(), hab = (itens.find(i => i.id === id) || {}).hab || id;
  return [id, hab, ...itens.filter(i => i.hab === hab).map(i => i.id)].filter((x, n, l) => l.indexOf(x) === n);
}
function imprevisto(hid, ds) {
  let v = lerJson(cfg('imp|' + ds + '|' + hid), null);
  if (!v) for (const x of impIds(hid)) if ((v = lerJson(cfg('imp|' + ds + '|' + x), null))) break;
  return v;
}
// tira as marcas do mesmo dia (menos a que vai ser regravada)
const impApagar = (id, ds, menos) => impIds(id).forEach(x => { if (x !== menos && cfg('imp|' + ds + '|' + x)) apaga('Config', { chave: 'imp|' + ds + '|' + x }); });
// "Não fiz" na notificação: só vale pro dia, some sozinho se marcar feito ou um imprevisto depois
const naofiz = (id, ds) => !feito(id, ds) && !imprevisto(id, ds) && !!cfg('nf|' + ds + '|' + id);
const CATS = { Profissional: ['Hora extra', 'Demanda urgente', 'Reunião fora de hora', 'Saúde', 'Outro'], Pessoal: ['Saúde', 'Família', CONTAS_URL ? 'Pet' : 'Pandora', 'Faculdade', 'Transporte', 'Cansaço', 'Outro'], Rotina: ['Não deu tempo', 'Me atrasei', 'Dormi demais', 'Esqueci', 'Sem vontade', 'Outro'] };
const catsDe = tipo => CATS[tipo].concat(lerJson(cfg('imp_cats'), {})[tipo] || []);
function folhaImprevisto(hid, ds, tipo, cat, criando) {
  const r = hid.startsWith('rt') && rotItem(hid);
  const h = r ? { nome: r.h + ' ' + r.n } : T('Habitos').find(x => x.id === hid) || {};
  const chip = (act, v, on) => `<button type="button" class="chip big-chip ${on ? 'on' : ''}" data-act="${act}" data-id="${e(hid)}" data-d="${ds}" data-tipo="${tipo}" data-v="${e(v)}">${e(v)}</button>`;
  folha(`<h2>Imprevisto</h2><p class="mut sm" style="margin:0">${e(h.nome || '')} · ${dm(ds)}</p>
  <div class="grid2" style="grid-template-columns:1fr 1fr 1fr;gap:8px;margin:14px 0">${Object.keys(CATS).map(t => chip('impTipo', t, t === tipo)).join('')}</div>
  <div class="chips">${catsDe(tipo).map(c => chip('impCat', c, c === cat)).join('')}<button type="button" class="chip big-chip" data-act="impNova" data-id="${e(hid)}" data-d="${ds}" data-tipo="${tipo}" aria-label="Criar categoria">+</button></div>
  ${criando ? `<form onsubmit="return false" class="row" style="margin-top:12px"><input name="cat" placeholder="Nova categoria" maxlength="30"><button class="btn sm" data-act="impCriar" data-id="${e(hid)}" data-d="${ds}" data-tipo="${tipo}">Criar</button></form>` : ''}
  <div style="height:16px"></div><button class="btn full" data-act="impSalvar" data-id="${e(hid)}" data-d="${ds}" data-tipo="${tipo}" data-v="${e(cat)}">Registrar imprevisto</button>
  ${imprevisto(hid, ds) ? `<div style="height:8px"></div><button class="btn danger full" data-act="impTirar" data-id="${e(hid)}" data-d="${ds}">Tirar imprevisto</button>` : ''}`);
}
function doDia(h, ds) {
  if ((h.frequencia || 'todo_dia') === 'semana') return String(h.dias_semana || '').split(',').map(s => s.trim()).includes(DOW[parse(ds).getDay()]);
  return true;
}
const feito = (id, ds) => { const r = acha('Habitos_Registro', ds + '|' + id); return !!(r && B(r.feito)); };
function marcarHabito(id, ds, valor) {
  const v = valor === undefined ? !feito(id, ds) : valor;
  put('Habitos_Registro', { data: ds, habito_id: id, feito: v, atualizado_em: new Date().toISOString() });
}
// hábito de "X vezes por semana": a semana vai de segunda a domingo
const semanaDe = ds => { const ini = addDays(ds, -((parse(ds).getDay() + 6) % 7)); return [...Array(7)].map((_, i) => addDays(ini, i)); };
const porSemana = h => h.frequencia === 'vezes' ? Math.min(7, Math.max(1, Math.round(num(h.vezes)) || 3)) : 0;
const feitosNaSemana = (h, ds) => semanaDe(ds).filter(d => feito(h.id, d)).length;
const bateuSemana = (h, ds) => feitosNaSemana(h, ds) >= porSemana(h);
function sequencia(h) {
  let d = today(), n = 0;
  if (porSemana(h)) { // conta semanas com a meta batida; a semana atual não quebra a sequência
    if (bateuSemana(h, d)) n++;
    for (let i = 0; i < 120; i++) { d = addDays(d, -7); if (!bateuSemana(h, d)) break; n++; }
    return n;
  }
  if (!feito(h.id, d)) d = addDays(d, -1);
  for (let i = 0; i < 800; i++) {
    if (doDia(h, d)) { if (feito(h.id, d)) n++; else break; }
    d = addDays(d, -1);
  }
  return n;
}
function melhorSeq(h) {
  const datas = T('Habitos_Registro').filter(r => r.habito_id === h.id && B(r.feito)).map(r => r.data).sort();
  if (!datas.length) return 0;
  let melhor = 0, atual = 0, d = datas[0]; const fim = today();
  if (porSemana(h)) {
    for (d = semanaDe(d)[0]; d <= fim; d = addDays(d, 7)) {
      if (bateuSemana(h, d)) melhor = Math.max(melhor, ++atual); else if (!semanaDe(d).includes(fim)) atual = 0;
    }
    return melhor;
  }
  for (let i = 0; i < 2000 && d <= fim; i++) {
    if (doDia(h, d)) { if (feito(h.id, d)) { atual++; melhor = Math.max(melhor, atual); } else if (d !== fim) atual = 0; }
    d = addDays(d, 1);
  }
  return melhor;
}
const habitoPorNome = ini => habitosAtivos().find(h => String(h.nome).toLowerCase().startsWith(ini));
const treinoDoDia = ds => T('Treinos').find(t => t.dia_semana === DOW[parse(ds).getDay()]);
const exercicios = tid => T('Treino_Exercicios').filter(x => x.treino_id === tid).sort((a, b) => num(a.ordem) - num(b.ordem));
const projetosVivos = () => T('Projetos').filter(p => !p.excluido_em);
const lancs = () => T('Fin_Lancamentos').filter(l => !B(l.cancelado));
const corCat = nome => { const c = T('Fin_Categorias').find(x => x.nome === nome); return (c && c.cor) || corDe(nome || 'Outros'); };
/* ---------- categorias, subcategorias e bancos ---------- */
const CAT_PADRAO = [
  ['Alimentação', '#35C759', ['Bar e Bebidas', 'Cafeterias', 'Restaurante ou Delivery', 'Supermercado']],
  ['Assinaturas', '#5AC8FA', ['Aplicativos', 'Revistas e Jornais', 'Serviços Digitais']],
  ['Caridade e Doações', '#FF4D6D', ['Ajuda a Familiares e Amigos', 'Doações a ONGs e Instituições', 'Dízimo e Ofertas']],
  ['Compras e Lazer', '#FF6FB5', ['Arte e Música', 'Cinema, Teatro e Shows', 'Coisas para Casa', 'Eletrônicos', 'Esportes e Equipamentos', 'Eventos e Atividades', 'Festas e Encontros', 'Fotografia', 'Jogos e Entretenimento', 'Pets e Suprimentos', 'Presentes', 'Roupas e Acessórios']],
  ['Educação e Desenvolvimento', '#8E5BD9', ['Cursos e Treinamentos', 'Livros e Materiais', 'Material Escolar', 'Mensalidades Escolares']],
  ['Emergências', '#FF3B30', ['Despesas Emergenciais', 'Cartão']],
  ['Empréstimos', '#8E8A86', ['Cartão de Crédito', 'Empréstimos Pessoais', 'Financiamento de Veículo', 'Limite', 'Pessoas']],
  ['Entretenimento Digital', '#B388FF', ['Aplicativos', 'Jogos Online']],
  ['Hobbies e Atividades', '#14B8A6', ['Arte e Música', 'Esportes e Equipamentos', 'Fotografia']],
  ['Impostos e Taxas', '#FF8A3D', ['IPTU', 'IR ou IPVA']],
  ['Investimentos', '#A3A322', ['Ações e Fundos', 'Criptomoedas', 'Proventos de Investimentos', 'Renda Fixa', 'Investimentos em mim']],
  ['Manutenção e Reparos', '#55555C', ['Reparos de Eletrodomésticos', 'Reparos Domésticos']],
  ['Moradia', '#8B5E3C', ['Aluguel', 'Condomínio', 'Financiamento de Imóvel', 'Gás', 'Internet e Telefone', 'Luz', 'Reformas e Melhorias', 'Água']],
  ['Outros', '#6B6B70', []],
  ['Pagamentos', '#2F4BA8', ['Boleto', 'Cartão de Crédito', 'Pagamentos Regulares', 'PIX, TED ou DOC', 'Transferências entre Minhas Contas', 'Transferências para Outras Pessoas']],
  [CONTAS_URL ? 'Pets' : 'Pandora', '#B5622F', ['Petshop e Acessórios', 'Ração e Alimentação', 'Veterinário e Medicamentos']],
  ['Poupança', '#6CC070', ['Fundo de Emergência', 'Reserva de Curto Prazo', 'Reserva de Longo Prazo']],
  ['Renda', '#1B7F2A', ['Aluguéis Recebidos', 'Aposentadoria e Pensão', 'Auxílio do Governo', 'Renda Extra', 'Rendimentos de Investimentos', 'Salários e Bônus', 'Trabalho por Conta Própria'], 'entrada'],
  ['Saúde e Bem-Estar', '#B3121F', ['Academia e Fitness', 'Bem-Estar (Spa, Terapias)', 'Consultas e Tratamentos', 'Dentista', 'Farmácia e Medicamentos', 'Planos de Saúde', 'Óptica']],
  ['Seguros', '#2F66D0', ['Seguro de Automóvel', 'Seguro de Vida', 'Seguro Residencial']],
  ['Serviços Financeiros e Bancários', '#4B1FA8', ['Assinaturas Financeiras', 'Taxas de Contas Bancárias']],
  ['Streaming', '#E5322D', ['Áudio', 'Podcasts', 'Vídeo']],
  ['Transporte', '#B5B015', ['Aplicativos de Mobilidade', 'Combustível', 'Estacionamento e Pedágio', 'IPVA e Licenciamento', 'Manutenção do Carro', 'Transporte Público']],
  ['Viagem', '#2BB3A8', ['Alimentação em Viagem', 'Hospedagem', 'Passagens e Transporte', 'Passeios e Lazer']]
];
// nomes antigos → [categoria nova, subcategoria]
const CAT_ANTIGA = {
  Casa: ['Moradia'], Comida: ['Alimentação'], Lazer: ['Compras e Lazer'], Estudos: ['Educação e Desenvolvimento'],
  'Saúde': ['Saúde e Bem-Estar'], 'Salário': ['Renda', 'Salários e Bônus'], Extra: ['Renda', 'Renda Extra'], Pets: [CONTAS_URL ? 'Pets' : 'Pandora']
};
const subsExtras = () => lerJson(cfg('subcats'), {});
const subsDe = cat => ((CAT_PADRAO.find(c => c[0] === cat) || [0, 0, []])[2]).concat(subsExtras()[cat] || []);
function subDe(l) {
  const s = cfg('sub|' + l.id);
  const v = s || (l.recorrente_id ? cfg('sub|' + l.recorrente_id) : '') || '';
  return v === '-' ? '' : v;
}
function setSub(id, sub, herdada) { if (sub || herdada || cfg('sub|' + id)) setCfg('sub|' + id, sub || '-'); }
const catsDoTipo = tipo => T('Fin_Categorias').filter(c => (c.tipo || 'saida') === tipo).sort((a, b) => num(a.ordem) - num(b.ordem));
const cartaoEmUso = c => B(c.ativo) || c.ativo === '' || c.ativo === undefined;
const cartoesAtivos = () => T('Fin_Cartoes').filter(cartaoEmUso);
function bancos() {
  const b = cartoesAtivos().map(c => [c.nome, c.nome, c.cor]);
  if (!acha('Fin_Cartoes', 'Carteira')) b.push(['Carteira', 'Carteira', '#8E8A86']);
  return b;
}
// Troca as categorias antigas pelas novas, uma vez só (depois de já ter baixado a planilha).
function migrarCategorias() {
  if (cfg('cats_v') === '2' || (conn().url && !sincronizou)) return;
  const antigas = T('Fin_Categorias').slice();
  CAT_PADRAO.forEach(([nome, cor, , tipo], i) => {
    const x = acha('Fin_Categorias', nome);
    put('Fin_Categorias', x ? { nome, ordem: i + 1 } : { nome, cor, tipo: tipo || 'saida', limite_mensal: '', ordem: i + 1 });
  });
  antigas.forEach(c => {
    const para = CAT_ANTIGA[c.nome]; if (!para) return;
    const [nova, sub] = para;
    ['Fin_Lancamentos', 'Fin_Recorrentes'].forEach(t => T(t).filter(l => l.categoria === c.nome).forEach(l => {
      put(t, Object.assign({}, l, { categoria: nova }));
      if (sub) setCfg('sub|' + l.id, sub);
    }));
    if (num(c.limite_mensal)) put('Fin_Categorias', { nome: nova, limite_mensal: num((acha('Fin_Categorias', nova) || {}).limite_mensal) + num(c.limite_mensal) });
    apaga('Fin_Categorias', c);
  });
  setCfg('cats_v', '2');
}

function gravarEdicao(id) {
  const l = achaLanc(id), f = formDados(), valor = calcular(f.valor);
  if (valor <= 0) { toast('Coloca o valor'); return false; }
  if (!f.data) { toast('Coloca a data'); return false; }
  const novos = { valor, descricao: f.descricao.trim() || f.sub || f.categoria, categoria: f.categoria, cartao: f.cartao };
  const mudou = f.data !== String(l.data).slice(0, 10) || valor !== num(l.valor) || ['descricao', 'categoria', 'cartao'].some(k => novos[k] !== (l[k] || ''));
  const mudouSub = f.sub !== subDe(l);
  const r = f.escopo === 'todos' && T('Fin_Recorrentes').find(x => x.id === l.recorrente_id);
  const subFixa = r ? cfg('sub|' + r.id) : '';
  if (mudou) put('Fin_Lancamentos', Object.assign({}, l, novos, { data: f.data }));
  if (mudouSub) setSub(l.id, f.sub, l.recorrente_id && cfg('sub|' + l.recorrente_id));
  if (r) {
    const irmaos = T('Fin_Lancamentos').filter(x => x.recorrente_id === r.id && x.id !== l.id);
    // os meses anteriores ficam como estavam
    if (subFixa) irmaos.filter(x => String(x.data) <= String(l.data) && !cfg('sub|' + x.id)).forEach(x => setCfg('sub|' + x.id, subFixa));
    put('Fin_Recorrentes', Object.assign({}, r, novos));
    setSub(r.id, f.sub);
    irmaos.filter(x => String(x.data) > String(l.data) && !pago(x.id) && !B(x.cancelado)).forEach(x => { put('Fin_Lancamentos', Object.assign({}, x, novos)); setSub(x.id, f.sub, subFixa); });
  }
  return true;
}

/* calculadora do campo de valor */
function calcular(txt) {
  const t = String(txt ?? '').match(/\d[\d.,]*|,\d+|[+\-−×÷*\/]/g) || [];
  const termos = []; let op = '+';
  t.forEach(x => {
    if (!/\d/.test(x)) { op = x; return; }
    const v = num(x);
    if (op === '×' || op === '*') termos[termos.length - 1] *= v;
    else if (op === '÷' || op === '/') termos[termos.length - 1] = v ? termos[termos.length - 1] / v : 0;
    else termos.push(op === '-' || op === '−' ? -v : v);
    op = '+';
  });
  return Math.round(termos.reduce((a, b) => a + b, 0) * 100) / 100;
}
const emReais = v => v.toFixed(2).replace('.', ',');
const campoValor = valor => `<div class="vcalc"><input name="valor" inputmode="decimal" placeholder="0,00" value="${e(valor)}" required><button type="button" class="ibtn" data-act="calcAbrir" aria-label="Calculadora">${svgP('M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01')}</button></div>`;
const TECLAS = ['C', '⌫', '÷', '×', '7', '8', '9', '−', '4', '5', '6', '+', '1', '2', '3', '=', '0', ',', 'OK'];
function fecharCalc(form) {
  const t = form.querySelector('.teclado'); if (t) t.remove();
  const inp = form.querySelector('[name=valor]');
  inp.readOnly = false;
  if (/[+−×÷*\/]/.test(inp.value)) inp.value = emReais(calcular(inp.value));
  resumoRec(form);
}

/* escolha de categoria › subcategoria dentro da folha aberta */
let CP = null;
function catPainel(cat, criando) {
  const sheet = $('.sheet'); if (!sheet || !CP) return;
  let box = sheet.querySelector('.catp');
  if (!box) { box = document.createElement('div'); box.className = 'catp'; sheet.appendChild(box); }
  sheet.classList.add('escolhendo');
  const dot = cor => `<i class="bola" style="background:${e(cor)}"></i>`;
  const linha = (act, v, txt, cor) => `<button type="button" class="li" data-act="${act}" data-v="${e(v)}">${dot(cor)}<span class="sp">${e(txt)}</span><span class="mut">›</span></button>`;
  const novo = (rotulo, act) => criando
    ? `<div class="row" style="margin:12px 0"><input name="novo" placeholder="Nome" maxlength="40"><button type="button" class="btn sm" data-act="${act}">Criar</button></div>`
    : `<button type="button" class="btn ghost full" style="margin:12px 0" data-act="catNovo">+ ${rotulo}</button>`;
  CP.cat = cat;
  box.innerHTML = cat
    ? `<div class="row"><button type="button" class="ibtn" data-act="catVoltar" aria-label="Voltar">‹</button><h2 class="sp">${e(cat)}</h2></div>
      ${novo('Criar subcategoria', 'subCriar')}<div class="card list">${linha('catOk', '', 'Sem subcategoria', '#3A3133')}${subsDe(cat).map(x => linha('catOk', x, x, corCat(cat))).join('')}</div>`
    : `<div class="row"><button type="button" class="ibtn" data-act="catFechar" aria-label="Voltar">‹</button><h2 class="sp">Categoria</h2></div>
      ${novo('Criar categoria', 'catCriar')}<div class="card list">${catsDoTipo(CP.tipo).map(c => linha('catVer', c.nome, c.nome, corCat(c.nome))).join('')}</div>`;
  sheet.scrollTop = 0;
}
function catFechar() {
  const sheet = $('.sheet'); if (!sheet) return;
  const box = sheet.querySelector('.catp'); if (box) box.remove();
  sheet.classList.remove('escolhendo'); posRodas();
}
const catRotulo = (cat, sub) => cat
  ? `<i class="bola" style="background:${e(corCat(cat))}"></i><span class="sp">${e(cat)}${sub ? ' › ' + e(sub) : ''}</span><span class="mut">›</span>`
  : '<span class="sp mut">Escolher categoria</span><span class="mut">›</span>';
function catEscolhida(sub) {
  const cat = CP.cat;
  $('.sheet [name=categoria]').value = cat; $('.sheet [name=sub]').value = sub;
  $('.sheet .catsel').innerHTML = catRotulo(cat, sub);
  catFechar();
}

const FREQS = [['semanal', 'Semanal', 'Semanalmente'], ['quinzenal', 'Quinzenal', 'Quinzenalmente'], ['mensal', 'Mensal', 'Mensalmente'], ['bimestral', 'Bimestral', 'Bimestralmente'], ['trimestral', 'Trimestral', 'Trimestralmente'], ['semestral', 'Semestral', 'Semestralmente'], ['anual', 'Anual', 'Anualmente']];
const dataN = (ini, f, i) => f === 'semanal' ? addDays(ini, 7 * i) : f === 'quinzenal' ? addDays(ini, 15 * i) : addMonths(ini, i * ({ bimestral: 2, trimestral: 3, semestral: 6, anual: 12 }[f] || 1));
const fimMes = m => addDays(mesAdd(m, 1) + '-01', -1);
function ocorrencias(r, de, ate) {
  const out = []; if (!r.inicio) return out;
  const max = num(r.parcelas_total) || (r.tipo === 'parcelada' ? 999 : 9999);
  for (let i = 0; i < max && i < 1500; i++) {
    const d = dataN(r.inicio, r.frequencia || 'mensal', i);
    if (d > ate) break; if (d >= de) out.push(d);
  }
  return out;
}
const lancDe = (r, d) => ({
  id: 'r_' + r.id + '_' + d, data: d, descricao: r.descricao, valor: num(r.valor), tipo: r.movimento || 'saida', categoria: r.categoria,
  forma: r.forma, cartao: r.cartao, recorrente_id: r.id, criado_em: new Date().toISOString()
});
// Lançamento real ou, num mês futuro, a conta fixa que ainda não foi gravada.
function achaLanc(id) {
  const l = T('Fin_Lancamentos').find(x => x.id === id); if (l) return l;
  const m = /^r_(.+)_(\d{4}-\d{2}-\d{2})$/.exec(id);
  const r = m && T('Fin_Recorrentes').find(x => x.id === m[1]);
  return r ? lancDe(r, m[2]) : null;
}
function lancsDoMes(m) {
  const L = lancs().filter(l => String(l.data).slice(0, 7) === m);
  if (m > today().slice(0, 7)) T('Fin_Recorrentes').filter(r => B(r.ativo)).forEach(r => ocorrencias(r, m + '-01', fimMes(m)).forEach(d => {
    const l = lancDe(r, d); if (!acha('Fin_Lancamentos', l.id)) L.push(l);
  }));
  return L;
}
const pago = id => B(cfg('pago|' + id));
function situacao(l) {
  const ent = l.tipo === 'entrada';
  if (pago(l.id)) return [ent ? 'Recebido' : 'Pago', 'var(--pos)'];
  if (ent) return ['A receber', 'var(--mut)'];
  return String(l.data).slice(0, 10) < today() ? ['Atrasado', 'var(--neg)'] : ['Não pago', '#FFB703'];
}
function gerarRecorrentes() {
  const hoje = today(), limite = addDays(hoje, -400);
  T('Fin_Recorrentes').filter(r => B(r.ativo)).forEach(r => {
    ocorrencias(r, r.inicio > limite ? r.inicio : limite, fimMes(hoje.slice(0, 7))).forEach(d => {
      const l = lancDe(r, d);
      if (!acha('Fin_Lancamentos', l.id)) put('Fin_Lancamentos', l);
    });
  });
}
function limparLixeira() {
  const corte = addDays(today(), -30);
  T('Projetos').filter(p => p.excluido_em && p.excluido_em < corte).forEach(apagarProjetoDeVez);
}
function apagarProjetoDeVez(p) {
  T('Projetos_Itens').filter(i => i.projeto_id === p.id).forEach(i => apaga('Projetos_Itens', i));
  T('Projetos_Checks').filter(i => i.projeto_id === p.id).forEach(i => apaga('Projetos_Checks', i));
  apaga('Projetos', p);
}
function manutencao() { migrarCategorias(); gerarRecorrentes(); limparLixeira(); aplicarTema(); }

const temasEscolhidos = () => String(cfg('frase_temas') || '').split(',').map(s => s.trim()).filter(Boolean);
function frasesAtivas() {
  let f = T('Frases').filter(x => B(x.ativa) || x.ativa === '');
  const ts = temasEscolhidos();
  if (ts.length) { const g = f.filter(x => ts.includes(String(x.tema || ''))); if (g.length) f = g; }
  return f;
}
function chipsTemas() {
  const ts = temasEscolhidos();
  return `<div class="chips"><button class="chip ${ts.length ? '' : 'on'}" data-act="temaFrase" data-v="">Todos</button>${TEMAS.map(([id, n]) => {
    const c = T('Frases').filter(f => f.tema === id && (B(f.ativa) || f.ativa === '')).length;
    return c ? `<button class="chip ${ts.includes(id) ? 'on' : ''}" data-act="temaFrase" data-v="${id}">${n} <span class="xs" style="opacity:.7">${c}</span></button>`
      : `<span class="chip" style="opacity:.45">${n} <span class="xs">em breve</span></span>`;
  }).join('')}</div>`;
}
function fraseDoDia() {
  const f = frasesAtivas();
  if (!f.length) return { id: '', texto: CONTAS_URL ? 'Um dia de cada vez.' : 'Conecte sua planilha pra suas frases aparecerem aqui.', autor: 'M.S' };
  const d = today(), ov = DB.meta.frase || {};
  if (ov.d === d) { const x = f.find(y => y.id === ov.id); if (x) return x; }
  return f[hash(d) % f.length];
}

/* ---------- pedaços de tela ---------- */
const IC = {
  casa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  cor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M16 15h2"/></svg>',
  proj: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>'
};
const svgP = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const ATALHOS = {
  inicio: ['Início', IC.casa, 'inicio', p => p === 'inicio' || p === ''],
  saude: ['Saúde', IC.cor, 'saude', p => /^(saude|treino|treinar|exercicios)/.test(p)],
  evolucao: ['Evolução', svgP('M12 10a6 6 0 0 0-6-6H3v2a6 6 0 0 0 6 6h3M12 14a6 6 0 0 1 6-6h3v1a6 6 0 0 1-6 6h-3M12 20V10'), 'evolucao', p => /^(evolucao|projeto|habito|lixeira)/.test(p)],
  treinos: ['Treinos', svgP('M6 8v8M18 8v8M3 10v4M21 10v4M6 12h12'), 'saude/treinos', p => /^(saude\/treinos|treino|treinar|exercicios)/.test(p)],
  alimentacao: ['Alimentação', svgP('M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M16 3c-2 2-2 6 0 8v10'), 'saude/alimentacao', p => /^saude\/alimentacao/.test(p)],
  financas: ['Finanças', IC.cart, 'financas', p => /^(financas|categorias|cartoes|contas|caixinhas)/.test(p)],
  widgets: ['Widgets', svgP('M3 3h8v8H3zM13 3h8v8h-8zM3 13h18v8H3z'), 'widgets', p => /^(widgets|contagem)/.test(p)],
  analises: ['Análises', svgP('M4 20V10M10 20V4M16 20v-7M22 20H2'), 'analises', p => /^analises/.test(p)],
  perfil: ['Perfil', svgP('M8 8a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6'), 'perfil', p => /^perfil/.test(p)],
  rotina: ['Rotina', svgP('M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M12 7v5l3 2'), 'saude/rotina', p => /^saude\/rotina/.test(p)],
  estudos: ['Estudos', svgP(LIVRO), 'estudos', p => /^(estudos|aula|nota)/.test(p)],
  aparelhos: ['Conectar aparelhos', svgP('M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0M9 8l1-5h4l1 5M9 16l1 5h4l1-5M12 10v2l1.500 1'), 'aparelhos', p => /^aparelhos/.test(p)],
  /* subtópicos: levam direto pra uma parte de dentro */
  projetos: ['Projetos', svgP('M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5.5 1.300.5 2.100h6c0-.8-.1-1.600.5-2.100A6 6 0 0 0 12 3Z'), 'evolucao/proj', p => /^(evolucao\/proj|projeto\/)/.test(p)],
  metas: ['Metas', svgP('M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M12 12h.010'), 'evolucao/meta', p => /^evolucao\/meta/.test(p)],
  habitos: ['Hábitos', svgP('M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M8 12.500l3 3 5-6'), 'evolucao/hab', p => /^(evolucao\/hab|habito\/)/.test(p)],
  contas: ['Contas fixas', svgP('M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6'), 'contas', p => /^contas/.test(p)],
  cartoes: ['Cartões', svgP('M3 6h18v12H3zM3 10h18M7 15h4'), 'cartoes', p => /^cartoes/.test(p)],
  caixinhas: ['Caixinhas', svgP('M4 9h16v11H4zM3 5h18v4H3zM10 13h4'), 'caixinhas', p => /^caixinhas/.test(p)],
  categorias: ['Categorias', svgP('M3 12V4h8l10 10-8 8zM7.500 8.500h.010'), 'categorias', p => /^categorias/.test(p)],
  revisao: ['Revisão', svgP('M20 11a8 8 0 0 0-14-5L4 8M4 4v4h4M4 13a8 8 0 0 0 14 5l2-2M20 20v-4h-4'), 'estudos/inv/rev', p => /^estudos\/inv\/rev/.test(p)],
  anotacoes: ['Anotações', svgP('M4 20l1-4L16 5l3 3L8 19zM14 7l3 3'), 'estudos/inv/notas', p => /^(estudos\/inv\/notas|nota\/)/.test(p)]
};
const ATALHOS_GRUPOS = [
  ['Categorias principais', 'Abrem a aba inteira', ['inicio', 'saude', 'estudos', 'financas', 'evolucao']],
  ['Saúde', 'Vai direto', ['treinos', 'alimentacao', 'rotina']],
  ['Evolução', 'Vai direto', ['projetos', 'metas', 'habitos']],
  ['Finanças', 'Vai direto', ['contas', 'cartoes', 'caixinhas', 'categorias']],
  ['Estudos', 'Vai direto', ['revisao', 'anotacoes']],
  ['Outros', '', ['analises', 'widgets', 'perfil']]
];
const SUBTOPICOS = ATALHOS_GRUPOS.slice(1, 5).flatMap(g => g[2]);
const BARRA_PADRAO = ['inicio', 'saude', 'estudos', 'financas', 'evolucao'];
const MAX_BARRA = 6;
const barra = () => {
  const salvo = String(cfg('barra') || '');
  if (salvo === 'nenhum') return [];
  const b = salvo.split(',').map(s => s.trim()).filter(x => ATALHOS[x]);
  if (!b.length) return BARRA_PADRAO;
  // quem já tinha montado a barra ganha o Estudos (até mexer na barra de novo)
  if (!cfg('est|barra') && !b.includes('estudos') && b.length < 5) b.splice(Math.ceil((b.length + 1) / 2) - 1, 0, 'estudos');
  return b.slice(0, MAX_BARRA);
};
function topo(titulo, opt = {}) {
  const nome = pf('nome') || '';
  const foto = pf('foto_url');
  const esq = opt.voltar ? `<button class="ibtn" data-act="voltar" aria-label="Voltar">←</button>` : `<button class="ibtn" data-act="menu" aria-label="Menu">☰</button>`;
  return `<div class="top">${esq}<div class="ttl">${e(titulo)}</div><span class="sync"></span>
    ${opt.voltar ? '' : `<a class="avatar" href="#/perfil">${foto ? `<img data-img="${e(foto)}" alt="">` : e((nome.match(/\b\w/g) || ['M', 'S']).slice(0, 2).join('').toUpperCase())}</a>`}</div>`;
}
/* a "onda" em volta do atalho aberto: o contorno sobe, abraça o ícone e desce */
const ONDA = '<svg class="onda" viewBox="0 0 170 66" preserveAspectRatio="none" aria-hidden="true"><path class="dentro" d="M0 63C22 63 28 54 33 38C39 17 48 6 70 6H100C122 6 131 17 137 38C142 54 148 63 170 63V66H0Z"/><path class="linha" d="M0 63C22 63 28 54 33 38C39 17 48 6 70 6H100C122 6 131 17 137 38C142 54 148 63 170 63"/></svg>';
function navBar(p, prev) {
  const b = barra(), bate = id => ATALHOS[id][3](p), ativo = b.find(id => SUBTOPICOS.includes(id) && bate(id)) || b.find(bate), meio = Math.ceil(b.length / 2);
  const a = id => { const [t, ic, h] = ATALHOS[id], on = id === ativo; return `<a href="#/${h}" class="${on ? 'on' : ''}">${on ? ONDA : ''}${ic}<i></i><span>${t}</span></a>`; };
  return `<nav class="bn${prev ? ' prev' : ''}${b.length ? b.length > 4 ? ' cheia' : '' : ' vazia'}"><div class="lado">${b.slice(0, meio).map(a).join('')}</div><button class="plus" ${prev ? '' : 'data-act="rapido"'} aria-label="Adicionar">+</button><div class="lado">${b.slice(meio).map(a).join('')}</div></nav>`;
}
/* ---------- foto do autor da frase ---------- */
const APELIDOS = { 'James Allen': 'James Allen (author)', 'Tomás de Kempis': 'Thomas à Kempis', 'La Rochefoucauld': 'François de La Rochefoucauld (writer)', 'Santo Agostinho': 'Agostinho de Hipona', 'Buda': 'Siddhartha Gautama', 'Nietzsche': 'Friedrich Nietzsche', 'Shakespeare': 'William Shakespeare', 'Dante': 'Dante Alighieri', 'Kant': 'Immanuel Kant', 'Rousseau': 'Jean-Jacques Rousseau', 'Kierkegaard': 'Søren Kierkegaard', 'Gandhi': 'Mahatma Gandhi', 'Goethe': 'Johann Wolfgang von Goethe', 'Horácio': 'Quinto Horácio Flaco', 'Cícero': 'Marco Túlio Cícero', 'Squire Bill Widener': '' };
const nomeAutor = a => { const t = String(a || '').split(' · ')[0].trim(); return /, o Velho/.test(t) ? t : t.split(',')[0].trim(); };
const AUTORES = {"Blaise Pascal":"Matemático, físico e filósofo francês (1623–1662). Criou uma das primeiras calculadoras mecânicas e deixou os “Pensamentos”, publicados depois de sua morte.","Khalil Gibran":"Escritor e pintor nascido no Líbano (1883–1931), que viveu nos Estados Unidos. “O profeta”, de 1923, é sua obra mais conhecida.","Tomás de Kempis":"Monge e escritor do século XV, a quem se atribui a “Imitação de Cristo”, um dos livros cristãos mais lidos.","Victor Hugo":"Escritor francês (1802–1885), autor de “Os miseráveis” e “O corcunda de Notre-Dame”. Defendeu causas sociais e passou anos no exílio.","Miguel de Cervantes":"Escritor espanhol (1547–1616). Foi soldado, ficou preso em Argel e escreveu “Dom Quixote”, marco do romance moderno.","La Rochefoucauld":"Escritor francês (1613–1680), conhecido pelas “Máximas”, frases curtas e afiadas sobre o comportamento humano.","James Allen":"Escritor inglês (1864–1912), pioneiro dos livros de desenvolvimento pessoal com “As a Man Thinketh” (O homem é aquilo que ele pensa).","Santo Agostinho":"Filósofo e bispo do norte da África (354–430). Nas “Confissões” conta a própria busca e mudança de vida.","Orison Swett Marden":"Escritor norte-americano (1850–1924). Órfão ainda criança, escreveu livros de motivação e fundou a revista “Success”.","Sêneca":"Nasceu em Córdoba, na Hispânia romana, por volta do ano 4 a.C. Foi filósofo estoico, escritor e político, e chegou a ser tutor e conselheiro do imperador Nero. Escreveu as Cartas a Lucílio e ensaios como Sobre a brevidade da vida. Morreu em 65 d.C., obrigado por Nero a tirar a própria vida.","Marco Aurélio":"Nasceu em Roma, em 121 d.C. Foi imperador romano de 161 a 180 e filósofo estoico. Governou entre guerras e uma peste, e escrevia diários pessoais para se manter firme: as Meditações, hoje um dos textos mais lidos do estoicismo.","Epicteto":"Nasceu em Hierápolis (atual Turquia), por volta de 50 d.C. Foi escravo, ganhou a liberdade e virou um dos grandes mestres do estoicismo. Não escreveu nada: seu aluno Arriano reuniu os ensinamentos no Manual (Encheirídion) e nos Discursos.","Confúcio":"Nasceu no estado de Lu, na China, em 551 a.C. Foi pensador e professor. Suas ideias sobre ética, respeito, estudo e bom governo moldaram a China por mais de dois mil anos e foram reunidas pelos discípulos nos Analectos.","Benjamin Franklin":"Nasceu em Boston, em 1706. Foi um dos Pais Fundadores dos Estados Unidos: escritor, cientista, diplomata e inventor (do para-raios e das lentes bifocais). Ajudou a redigir a Declaração de Independência e fundou uma das primeiras bibliotecas por assinatura do país.","Aristóteles":"Nasceu em Estagira, na Grécia, em 384 a.C. Foi aluno de Platão e professor de Alexandre, o Grande. Escreveu sobre lógica, ética, política, biologia e física, e fundou o Liceu, em Atenas.","Buda":"Nasceu como Sidarta Gautama, em Lumbini (atual Nepal), por volta do século V a.C. Era um príncipe que deixou a vida de luxo para buscar o fim do sofrimento e, segundo a tradição, alcançou o despertar. É o fundador do budismo.","Lao-Tsé":"Figura da China antiga (século VI a.C., segundo a tradição). É considerado o autor do Tao Te Ching e o fundador do taoismo, que ensina a viver em harmonia com o fluxo natural das coisas. Historiadores ainda debatem se foi uma pessoa só.","Miyamoto Musashi":"Nasceu no Japão, por volta de 1584. Foi samurai e venceu dezenas de duelos. Criou o estilo de duas espadas e também foi pintor. Pouco antes de morrer, em 1645, escreveu O Livro dos Cinco Anéis.","Virgílio":"Nasceu perto de Mântua, na Itália, em 70 a.C. É o maior poeta de Roma. Escreveu a Eneida, poema épico sobre a origem de Roma, além das Bucólicas e das Geórgicas.","Nietzsche":"Nasceu em Röcken, na Alemanha, em 1844. Foi filólogo e filósofo, e virou professor universitário aos 24 anos. Escreveu Assim falou Zaratustra e Além do bem e do mal, e criticou a moral tradicional.","Theodore Roosevelt":"Nasceu em Nova York, em 1858. Foi o 26º presidente dos Estados Unidos (1901–1909). Criou parques e florestas nacionais e ganhou o Nobel da Paz em 1906 por ajudar a encerrar a guerra entre Rússia e Japão.","Martin Luther King Jr.":"Nasceu em Atlanta (EUA), em 1929. Foi pastor e líder do movimento pelos direitos civis, defendendo a luta não violenta contra a segregação. Fez o discurso \"Eu tenho um sonho\" (1963) e ganhou o Nobel da Paz em 1964. Foi assassinado em 1968.","Shakespeare":"Nasceu em Stratford-upon-Avon (Inglaterra), em 1564. Foi dramaturgo e poeta. Escreveu cerca de 37 peças, como Hamlet, Romeu e Julieta, Macbeth e Otelo, além de 154 sonetos. Morreu em 1616.","Ernest Hemingway":"Nasceu em Oak Park (EUA), em 1899. Foi escritor e jornalista, autor de O velho e o mar, Adeus às armas e Por quem os sinos dobram. Ganhou o Pulitzer em 1953 e o Nobel de Literatura em 1954.","Platão":"Nasceu em Atenas, por volta de 428 a.C. Foi discípulo de Sócrates e fundou a Academia, uma das primeiras escolas de filosofia. Escreveu diálogos como A República e O Banquete.","Horácio":"Nasceu em Venúsia (Itália), em 65 a.C. Foi poeta na época do imperador Augusto e escreveu as Odes e as Sátiras. É dele a expressão \"carpe diem\" (aproveite o dia).","Ovídio":"Nasceu em Sulmona (Itália), em 43 a.C. Foi poeta romano, autor de Metamorfoses e Arte de Amar. Foi exilado por Augusto numa cidade junto ao mar Negro, onde morreu por volta de 17 d.C.","Xunzi":"Nasceu na China, por volta de 310 a.C. Foi filósofo confucionista e defendia que o ser humano se aperfeiçoa pelo estudo e pela disciplina. Sua obra leva o mesmo nome: Xunzi.","Leonardo da Vinci":"Nasceu em Vinci (Itália), em 1452. Foi pintor, inventor, engenheiro e anatomista. Pintou a Mona Lisa e A Última Ceia, e seus cadernos trazem estudos de voo, anatomia e máquinas.","James Clear":"Escritor americano que estuda e ensina sobre hábitos. É autor de Hábitos Atômicos (2018), best-seller mundial que mostra como pequenas mudanças diárias geram grandes resultados.","Péricles, segundo Tucídides":"Péricles nasceu em Atenas, por volta de 495 a.C. Foi o estadista que liderou Atenas na sua era de ouro: fortaleceu a democracia e impulsionou a construção do Partenon. A frase vem do discurso fúnebre registrado pelo historiador Tucídides.","J. R. R. Tolkien":"Nasceu em Bloemfontein (África do Sul), em 1892. Foi escritor e professor da Universidade de Oxford. Criou a Terra-média em O Hobbit (1937) e O Senhor dos Anéis.","J. K. Rowling":"Nasceu em Yate (Inglaterra), em 1965. Escreveu a série Harry Potter, que vendeu centenas de milhões de livros no mundo e virou filmes.","Nelson Mandela":"Nasceu em Mvezo (África do Sul), em 1918. Lutou contra o apartheid e ficou 27 anos preso. Ganhou o Nobel da Paz em 1993 e foi o primeiro presidente eleito democraticamente do país (1994–1999).","Maya Angelou":"Nasceu em St. Louis (EUA), em 1928. Foi poeta, escritora e ativista dos direitos civis. Escreveu Eu sei por que o pássaro canta na gaiola (1969) e recebeu a Medalha Presidencial da Liberdade.","Malala Yousafzai":"Nasceu em Mingora (Paquistão), em 1997. É ativista pela educação das meninas e sobreviveu a um ataque do Talibã em 2012. Ganhou o Nobel da Paz em 2014, aos 17 anos: a pessoa mais jovem a receber o prêmio.","Audre Lorde":"Nasceu em Nova York, em 1934. Foi poeta, ensaísta e ativista. Escreveu sobre feminismo, racismo e identidade, e é autora de Irmã Outsider.","Guimarães Rosa":"Nasceu em Cordisburgo (MG), em 1908. Foi médico, diplomata e escritor. Autor de Sagarana e Grande Sertão: Veredas (1956), revolucionou a prosa brasileira. Foi membro da Academia Brasileira de Letras.","Fernando Pessoa":"Nasceu em Lisboa, em 1888. Foi poeta e criou heterônimos, vozes de poetas diferentes, como Álvaro de Campos, Ricardo Reis e Alberto Caeiro. Em vida, publicou o livro Mensagem (1934); o Livro do Desassossego saiu depois.","Gandhi":"Nasceu em Porbandar (Índia), em 1869. Foi advogado e líder da independência da Índia, defendendo a não violência, como na Marcha do Sal (1930). Ficou conhecido como Mahatma, \"grande alma\".","Steve Jobs":"Nasceu em São Francisco (EUA), em 1955. Cofundou a Apple e liderou o lançamento do Macintosh, do iPod, do iPhone e do iPad. Também comandou o estúdio Pixar.","Provérbio inglês":"Ditado popular de autoria desconhecida, passado de geração em geração na Inglaterra.","Provérbio chinês":"Ditado popular de autoria desconhecida, passado de geração em geração na China.","Musônio Rufo":"Nasceu na Etrúria (Itália), no século I d.C. Foi filósofo estoico romano e professor de Epicteto. Defendia que filosofia se pratica no dia a dia e que as mulheres também deviam estudá-la.","Will Durant, resumindo Aristóteles":"Will Durant nasceu em North Adams (EUA), em 1885. Foi historiador e filósofo, autor de A História da Civilização (com Ariel Durant), que ganhou o Pulitzer em 1968. A frase é o resumo que ele fez do pensamento de Aristóteles sobre hábitos.","Heráclito":"Nasceu em Éfeso (atual Turquia), por volta de 535 a.C. Foi filósofo pré-socrático e ficou famoso por dizer que tudo muda o tempo todo: ninguém entra duas vezes no mesmo rio.","Demócrito":"Nasceu em Abdera (Grécia antiga), por volta de 460 a.C. Foi filósofo pré-socrático e um dos criadores da teoria atômica: tudo seria formado por átomos.","Hesíodo":"Nasceu em Ascra (Grécia), por volta do século VIII a.C. Foi poeta e escreveu Os Trabalhos e os Dias e a Teogonia.","Plínio, o Velho":"Nasceu em Como (Itália), em 23 d.C. Foi naturalista e comandante romano. Escreveu a História Natural, enciclopédia em 37 livros. Morreu em 79 d.C., na erupção do Vesúvio, quando tentava resgatar pessoas.","Cícero":"Nasceu em Arpino (Itália), em 106 a.C. Foi orador, advogado, político e filósofo romano, e chegou a cônsul em 63 a.C. Seus discursos e cartas são modelo de latim.","Goethe":"Nasceu em Frankfurt (Alemanha), em 1749. Foi escritor, cientista e estadista. Escreveu Fausto e Os Sofrimentos do Jovem Werther.","Samuel Johnson":"Nasceu em Lichfield (Inglaterra), em 1709. Foi escritor e crítico literário. Compilou o Dicionário da Língua Inglesa (1755), feito quase todo por ele mesmo, com poucos ajudantes.","Voltaire":"Nasceu em Paris, em 1694 (François-Marie Arouet). Foi filósofo do Iluminismo, defensor da liberdade de expressão e da tolerância religiosa. Escreveu Cândido.","Squire Bill Widener, citado por Theodore Roosevelt":"Pouco se sabe sobre ele. Theodore Roosevelt, na autobiografia, contou que aprendeu essa frase com Bill Widener, um conhecido da região de Widener's Valley, na Virgínia.","Frederick Douglass":"Nasceu escravizado em Maryland (EUA), em 1818. Fugiu, aprendeu a ler e escrever e se tornou um dos maiores oradores e líderes do movimento abolicionista. Escreveu a Narrativa da Vida de Frederick Douglass.","Thomas Edison":"Nasceu em Milan, Ohio (EUA), em 1847. Foi inventor e registrou mais de mil patentes, incluindo o fonógrafo e uma lâmpada incandescente prática. Criou o laboratório de pesquisa de Menlo Park.","Vince Lombardi":"Nasceu no Brooklyn, Nova York, em 1913. Foi técnico de futebol americano e levou o Green Bay Packers a cinco títulos da NFL, incluindo os dois primeiros Super Bowls. O troféu do Super Bowl leva o nome dele.","Chuck Close":"Nasceu em Monroe, Washington (EUA), em 1940. Foi pintor e fotógrafo, famoso pelos retratos gigantes feitos em grade. Depois de um colapso na coluna, em 1988, ficou parcialmente paralisado e voltou a pintar.","Jim Rohn":"Nasceu em Yakima, Washington (EUA), em 1930. Foi empresário e palestrante de desenvolvimento pessoal, e mentor de nomes como Tony Robbins.","Homero":"Poeta grego da antiguidade (cerca do século VIII a.C.), a quem se atribuem a Ilíada e a Odisseia, os dois grandes poemas épicos da Grécia. Quase nada se sabe com certeza sobre a vida dele.","Dante":"Nasceu em Florença, em 1265. Foi poeta e escreveu A Divina Comédia, viagem pelo Inferno, pelo Purgatório e pelo Paraíso, obra que ajudou a firmar a língua italiana na literatura.","Montaigne":"Nasceu no castelo de Montaigne (França), em 1533. Criou o ensaio como gênero literário: nos Ensaios, ele reflete sobre si mesmo, a vida, a morte e os costumes.","Kant":"Nasceu em Königsberg (Prússia), em 1724. Foi filósofo e escreveu a Crítica da Razão Pura. Defendia a autonomia da razão e uma ética baseada no dever.","Ralph Waldo Emerson":"Nasceu em Boston, em 1803. Foi ensaísta e poeta, e o principal nome do transcendentalismo americano. Escreveu Autoconfiança.","Henry David Thoreau":"Nasceu em Concord, Massachusetts (EUA), em 1817. Foi escritor e naturalista. Morou dois anos numa cabana no lago Walden, o que originou o livro Walden. Seu ensaio Desobediência Civil inspirou Gandhi e Martin Luther King Jr.","Thoreau":"Nasceu em Concord, Massachusetts (EUA), em 1817. Foi escritor e naturalista. Morou dois anos numa cabana no lago Walden, o que originou o livro Walden. Seu ensaio Desobediência Civil inspirou Gandhi e Martin Luther King Jr.","Mark Twain":"Nasceu em Florida, Missouri (EUA), em 1835 (Samuel Clemens). Foi escritor e humorista, autor de As Aventuras de Tom Sawyer e As Aventuras de Huckleberry Finn.","C. S. Lewis":"Nasceu em Belfast, em 1898. Foi escritor e professor nas universidades de Oxford e Cambridge. Criou As Crônicas de Nárnia e escreveu Cartas de um Diabo a seu Aprendiz e Cristianismo Puro e Simples.","Albert Camus":"Nasceu em Mondovi (Argélia), em 1913. Foi escritor e filósofo, autor de O Estrangeiro, O Mito de Sísifo e A Peste. Ganhou o Nobel de Literatura em 1957, aos 44 anos.","Eleanor Roosevelt":"Nasceu em Nova York, em 1884. Foi primeira-dama dos EUA (1933–1945), diplomata e ativista. Liderou a comissão que redigiu a Declaração Universal dos Direitos Humanos (1948).","Franklin D. Roosevelt":"Nasceu em Hyde Park, Nova York, em 1882. Foi o 32º presidente dos EUA e o único eleito quatro vezes. Liderou o país na Grande Depressão (com o New Deal) e na Segunda Guerra Mundial.","Winston Churchill":"Nasceu no Palácio de Blenheim (Inglaterra), em 1874. Foi primeiro-ministro do Reino Unido durante a Segunda Guerra Mundial e ganhou o Nobel de Literatura em 1953.","Helen Keller":"Nasceu em Tuscumbia, Alabama (EUA), em 1880. Ficou cega e surda antes dos 2 anos. Com a professora Anne Sullivan, aprendeu a se comunicar, formou-se na universidade, escreveu livros e defendeu os direitos de pessoas com deficiência.","Anaïs Nin":"Nasceu em Neuilly-sur-Seine (França), em 1903. Foi escritora, conhecida principalmente pelos Diários, que escreveu por décadas, além de contos e romances.","Brené Brown":"Nasceu em San Antonio, Texas (EUA), em 1965. É pesquisadora e professora. Estuda coragem, vulnerabilidade e vergonha, e escreveu A Coragem de Ser Imperfeito.","Viktor Frankl":"Nasceu em Viena, em 1905. Foi psiquiatra e sobreviveu a campos de concentração nazistas. Criou a logoterapia, que busca o sentido da vida, e escreveu Em Busca de Sentido.","John F. Kennedy":"Nasceu em Brookline, Massachusetts (EUA), em 1917. Foi o 35º presidente dos EUA (1961–1963) e lançou a meta de levar o ser humano à Lua. Foi assassinado em Dallas, em 1963.","Ruth Bader Ginsburg":"Nasceu no Brooklyn, Nova York, em 1933. Foi advogada e ministra da Suprema Corte dos EUA de 1993 até 2020. Dedicou a carreira à defesa da igualdade de gênero.","Giordano Bruno, ao ser condenado, 1600":"Giordano Bruno nasceu em Nola (Itália), em 1548. Foi frade, filósofo e astrônomo, e defendia que o universo é infinito e cheio de outros sóis. Foi queimado pela Inquisição em Roma, em 1600. A frase é atribuída a ele ao ouvir a sentença.","Martinho Lutero":"Nasceu em Eisleben (Alemanha), em 1483. Foi monge e teólogo. Em 1517 publicou as 95 teses, marco da Reforma Protestante, e traduziu a Bíblia para o alemão.","Alfred Tennyson":"Nasceu em Somersby (Inglaterra), em 1809. Foi o poeta oficial da rainha Vitória e escreveu poemas como Ulisses e In Memoriam.","William Ernest Henley":"Nasceu em Gloucester (Inglaterra), em 1849. Foi poeta e escreveu o famoso poema \"Invictus\" (1875), sobre se manter firme diante das dificuldades.","Rudyard Kipling":"Nasceu em Bombaim (Índia), em 1865. Escreveu O Livro da Selva e o poema \"Se...\". Ganhou o Nobel de Literatura em 1907, sendo o laureado mais jovem até então.","Robert Frost":"Nasceu em São Francisco (EUA), em 1874. Foi poeta, autor de \"A estrada não percorrida\", e ganhou quatro prêmios Pulitzer de poesia.","Henry S. Haskins":"Escritor americano do século XX. A frase vem do livro Meditações em Wall Street (1940).","Paulo Coelho":"Nasceu no Rio de Janeiro, em 1947. Escreveu O Alquimista (1988), um dos livros brasileiros mais vendidos e traduzidos do mundo. É membro da Academia Brasileira de Letras.","Emily Brontë":"Nasceu em Thornton (Inglaterra), em 1818. Foi escritora e poeta. Seu único romance, O Morro dos Ventos Uivantes (1847), é um clássico da literatura inglesa.","Charlotte Brontë":"Nasceu em Thornton (Inglaterra), em 1816. Escreveu Jane Eyre (1847), publicado sob o pseudônimo Currer Bell, um clássico da literatura inglesa.","Louisa May Alcott":"Nasceu em Germantown, Pensilvânia (EUA), em 1832. Escreveu Mulherzinhas (1868). Também foi abolicionista e defendeu o direito de voto das mulheres.","Mary Shelley":"Nasceu em Londres, em 1797. Começou a escrever Frankenstein aos 18 anos, e o livro saiu em 1818, considerado um dos primeiros romances de ficção científica.","Rabindranath Tagore":"Nasceu em Calcutá (Índia), em 1861. Foi poeta, músico e escritor. Foi o primeiro não europeu a ganhar o Nobel de Literatura (1913) e compôs os hinos nacionais da Índia e de Bangladesh.","Sophie Scholl":"Nasceu em Forchtenberg (Alemanha), em 1921. Era estudante e integrava o grupo de resistência não violenta Rosa Branca contra o nazismo. Foi executada em 1943, aos 21 anos.","Anne Frank":"Nasceu em Frankfurt (Alemanha), em 1929. Era uma menina judia que se escondeu em Amsterdã durante a ocupação nazista e escreveu um diário. Morreu em 1945, no campo de Bergen-Belsen. O diário foi publicado pelo pai dela depois da guerra.","Booker T. Washington":"Nasceu escravizado na Virgínia (EUA), em 1856. Tornou-se educador e fundou o Instituto Tuskegee, no Alabama. Escreveu a autobiografia Memórias de um negro americano.","Amelia Earhart":"Nasceu em Atchison, Kansas (EUA), em 1897. Foi aviadora e a primeira mulher a cruzar o Atlântico sozinha em voo (1932). Desapareceu em 1937, numa tentativa de dar a volta ao mundo de avião.","Dhammapada":"Coleção de versos budistas, atribuída aos ensinamentos de Buda, parte do cânone Pali. É um dos textos mais lidos do budismo e fala de mente, disciplina e como viver bem.","Sócrates":"Nasceu em Atenas, por volta de 470 a.C. Não escreveu nada: seu método de fazer perguntas e a ideia de \"conhecer a si mesmo\" chegaram até nós por Platão e Xenofonte. Foi condenado à morte em 399 a.C.","Kierkegaard":"Nasceu em Copenhague, em 1813. Foi filósofo e teólogo, considerado o pai do existencialismo. Escreveu Temor e Tremor e O Conceito de Angústia.","Rousseau":"Nasceu em Genebra, em 1712. Foi filósofo do Iluminismo. Escreveu Do Contrato Social e Emílio, que influenciaram a Revolução Francesa.","Epicuro":"Nasceu em Samos (Grécia), em 341 a.C. Fundou em Atenas a escola do Jardim e ensinava que a vida boa é feita de prazeres simples, amizade e ausência de medo.","M.S":"Essa é sua! Uma frase que você mesma escreveu para lembrar de si.","Naruto Uzumaki":"Protagonista de Naruto (criado por Masashi Kishimoto). Órfão e mal visto pela vila quando criança, treina sem parar para realizar o sonho de se tornar Hokage, o líder da Vila da Folha, e acaba reconhecido como herói.","Haku":"Personagem de Naruto. Jovem ninja de gelo que luta ao lado de Zabuza no arco da Terra das Ondas. Ele luta para proteger quem o aceitou.","Obito Uchiha":"Personagem de Naruto. Ninja da Folha e colega de equipe de Kakashi. Sempre valorizou os amigos acima das regras, e seu arco está entre os mais marcantes da série.","Jiraiya":"Personagem de Naruto. Um dos três Sannin lendários, mestre de Naruto e escritor de romances. Também é conhecido como o Eremita dos Sapos.","Hinata Hyuga":"Personagem de Naruto. Herdeira do clã Hyuga, começa tímida e insegura e cresce até virar uma das ninjas mais corajosas da série.","Itachi Uchiha":"Personagem de Naruto. Prodígio do clã Uchiha, carrega um dos segredos mais pesados da série e é muito admirado pelos fãs pela lealdade à vila e ao irmão, Sasuke.","Pain (Nagato)":"Personagem de Naruto. Líder da Akatsuki. Cresceu no meio de guerras e perdas, e sua visão sobre dor e paz é uma das mais discutidas da série.","Goku":"Protagonista de Dragon Ball (criado por Akira Toriyama). Guerreiro saiyajin criado na Terra, vive para treinar, superar os próprios limites e proteger o planeta.","Vegeta":"Personagem de Dragon Ball. Príncipe dos saiyajins: começa como vilão, vira aliado e eterno rival de Goku. É conhecido pelo orgulho e pela disciplina de treino.","Natsu Dragneel":"Personagem de Fairy Tail (criado por Hiro Mashima). Mago de fogo da guilda Fairy Tail, que usa a magia de Dragon Slayer. Cresceu procurando o dragão que o criou e é movido pela lealdade aos amigos.","Erza Scarlet":"Personagem de Fairy Tail (criado por Hiro Mashima). Maga de classe S da Fairy Tail, apelidada de Titânia. Famosa pela força e pela disciplina, e por trocar de armaduras em batalha.","Gray Fullbuster":"Personagem de Fairy Tail (criado por Hiro Mashima). Mago de gelo da Fairy Tail e um dos melhores amigos (e rivais) de Natsu.","Lucy Heartfilia":"Personagem de Fairy Tail (criado por Hiro Mashima). Maga de espíritos estelares que entra na Fairy Tail ao conhecer Natsu. Escritora no coração, ela é a ponte emocional do grupo.","Makarov Dreyar":"Personagem de Fairy Tail (criado por Hiro Mashima). Terceiro mestre da guilda Fairy Tail. Trata os membros como família e acredita que a guilda deve seguir o próprio coração.","Mirajane Strauss":"Personagem de Fairy Tail (criado por Hiro Mashima). Maga da Fairy Tail, a Demônio de Mira. Cuida do bar da guilda e é conhecida pela gentileza e pela força.","Elfman Strauss":"Personagem de Fairy Tail (criado por Hiro Mashima). Mago da Fairy Tail, irmão de Mirajane. Vive repetindo que um homem de verdade nunca desiste.","Juvia Lockser":"Personagem de Fairy Tail (criado por Hiro Mashima). Maga de água da Fairy Tail, de personalidade intensa e muito fiel aos amigos.","Mavis Vermillion":"Personagem de Fairy Tail (criado por Hiro Mashima). Fundadora e primeira mestra da Fairy Tail, apelidada de Tática. Fundou a guilda para que ninguém ficasse sozinho.","Rogue Cheney":"Personagem de Fairy Tail (criado por Hiro Mashima). Mago da guilda Sabertooth e Dragon Slayer das sombras. Mais tarde se junta à Fairy Tail.","Tanjiro Kamado":"Personagem de Demon Slayer (criado por Koyoharu Gotouge). Protagonista da série. Vira caçador de demônios para curar a irmã, Nezuko, e vingar a família, sem perder a gentileza.","Sabito":"Personagem de Demon Slayer (criado por Koyoharu Gotouge). Jovem espadachim e aluno de Urokodaki. Aparece no treino de Tanjiro e o ajuda a superar um limite.","Jigoro Kuwajima":"Personagem de Demon Slayer (criado por Koyoharu Gotouge). Ex-Pilar do Trovão e mestre de Zenitsu. Treinou o discípulo mesmo quando ele quis desistir.","Kyojuro Rengoku":"Personagem de Demon Slayer (criado por Koyoharu Gotouge). Pilar da Chama dos caçadores de demônios. Conhecido pelo otimismo, pela força e pela frase que inspira quem o assiste.","Giyu Tomioka":"Personagem de Demon Slayer (criado por Koyoharu Gotouge). Pilar da Água. Reservado, foi quem encontrou Tanjiro e Nezuko e o colocou no caminho de caçador de demônios.","Tamayo":"Personagem de Demon Slayer (criado por Koyoharu Gotouge). Médica e demônio que lutou do lado dos humanos. Pesquisa uma cura para os demônios.","Asta":"Personagem de Black Clover (criado por Yūki Tabata). Protagonista da série. Nasceu sem magia num mundo em que todos têm, mas treina duro e usa antimagia para realizar o sonho de ser o Imperador Mago.","Yami Sukehiro":"Personagem de Black Clover (criado por Yūki Tabata). Capitão dos Touros Negros, o esquadrão considerado o pior do reino, e mentor de Asta. Famoso por mandar todos superarem os próprios limites.","Vanessa Enoteca":"Personagem de Black Clover (criado por Yūki Tabata). Maga dos Touros Negros, usa magia de fios do destino e é muito leal ao time.","Ash Ketchum":"Protagonista do anime Pokémon (criado por Satoshi Tajiri). Treinador de Pallet Town, parceiro do Pikachu, que viaja o mundo para ser um Mestre Pokémon. Seu jeito é pura persistência e amizade.","Jessie":"Personagem do anime Pokémon. Integrante da Equipe Rocket e rival de Ash. É vilã, mas muito leal aos colegas de equipe.","Mamoru Endou":"Personagem de Super Onze (Inazuma Eleven, criado pela Level-5). Capitão e goleiro do time de futebol do colégio Raimon. Otimista, acredita no poder do time e nunca desiste do jogo.","Shuuya Gouenji":"Personagem de Super Onze (Inazuma Eleven, criado pela Level-5). Atacante principal do Raimon, de poucas palavras e chute de fogo.","Ichirouta Kazemaru":"Personagem de Super Onze (Inazuma Eleven, criado pela Level-5). Defensor do Raimon e corredor rápido, sempre querendo evoluir.","Kazuya Ichinose":"Personagem de Super Onze (Inazuma Eleven, criado pela Level-5). Jogador de futebol e antigo amigo de Endou. Volta a jogar com ele no Raimon.","Jin Kageno":"Personagem de Super Onze (Inazuma Eleven, criado pela Level-5). Jogador do Raimon, conhecido por ter a presença tão discreta que quase ninguém o nota."};
const chaveAutor = a => String(a || '').split(' · ')[0].trim();
const bioAutor = a => AUTORES[chaveAutor(a)] || AUTORES[nomeAutor(a)] || 'Ainda não tenho um resumo sobre essa pessoa.';
const obraAutor = a => String(a || '').split(' · ').slice(1).join(' · ');
const semFoto = n => !n || /^melhor de si$|^prov[ée]rbio|desconhecido|an[ôo]nimo|^cr[ôo]nicas|^b[íi]blia|\d+:\d+/i.test(n);
async function fotoAutor(n) {
  const minha = pf('autor_foto|' + n); if (minha) return imgUrl(minha);
  if (/^M\.?S\.?$/i.test(n)) return imgUrl(pf('foto_url'));
  const titulo = n in APELIDOS ? APELIDOS[n] : n;
  if (semFoto(titulo)) return '';
  let cache = {}; try { cache = JSON.parse(localStorage.getItem('msw_autores')) || {}; } catch (err) { }
  if (titulo in cache) return cache[titulo];
  try {
    let url = '';
    for (const lingua of ['pt', 'en']) {
      const j = await (await fetch(`https://${lingua}.wikipedia.org/w/api.php?action=query&format=json&origin=*&prop=pageimages&piprop=thumbnail&pithumbsize=600&redirects=1&titles=${encodeURIComponent(titulo)}`)).json();
      const pg = Object.values((j.query || {}).pages || {})[0] || {};
      if (pg.thumbnail) { url = pg.thumbnail.source; break; }
    }
    cache[titulo] = url; try { localStorage.setItem('msw_autores', JSON.stringify(cache)); } catch (err) { }
    return url;
  } catch (err) { return ''; }
}
function cardFrase(f, widget) {
  const n = nomeAutor(f.autor), obra = obraAutor(f.autor), ch = chaveAutor(f.autor);
  return `<div class="card frase"><div class="foto" data-autor="${e(n)}"></div>
  <div class="autor"><i></i>${e(n || 'Frase do dia')}</div><q>${e(f.texto)}</q>
  ${obra || f.tema ? `<div class="obra">${e(obra || nomeTema(f.tema))}</div>` : ''}
  <div class="acoes">${f.id ? `<button class="btn sm ghost" data-act="favFrase" data-id="${e(f.id)}">${B(f.favorita) ? '♥' : '♡'}</button>` : ''}
  <button class="btn sm ghost" data-act="outraFrase">Outra frase</button>${ch ? `<button class="btn sm ghost sobre" data-act="sobreAutor" data-a="${e(f.autor || '')}" aria-label="Descubra mais sobre o autor" title="Descubra mais sobre o autor">?</button>` : ''}${widget ? `<a class="btn sm ghost" href="./" target="_blank">App</a>` : ''}</div></div>`;
}
function prog(f, t, c = 0, nf = 0) {
  return `<div class="prog"><b>${f} de ${t}</b><span class="mut sm">feitos hoje</span><div class="bar"><i style="width:${t ? Math.round(f / t * 100) : 0}%"></i>${c ? `<u class="cz" style="width:${Math.round(c / t * 100)}%"></u>` : ''}${nf ? `<u class="nf" style="width:${Math.round(nf / t * 100)}%"></u>` : ''}</div></div>`;
}
// marcado como imprevisto e não feito: aparece em cinza
const cinza = (id, ds) => !feito(id, ds) && !!imprevisto(id, ds);
// quantidade de bolinhas = quantidade de vezes que o hábito pede
function bolinhas(h, ds) {
  const bola = (f, t, c, nf) => `<i class="${f ? 'f' : nf ? 'nf' : c ? 'cz' : ''} ${t ? 't' : ''}"></i>`;
  const n = porSemana(h);
  if (n) {
    // primeiro as feitas, depois as de imprevisto, depois as de "não fiz"
    const f = feitosNaSemana(h, ds), hojeFeito = feito(h.id, ds);
    const antesCz = semanaDe(ds).filter(d => d !== ds && cinza(h.id, d)).length, c = antesCz + (cinza(h.id, ds) ? 1 : 0);
    const antesNf = semanaDe(ds).filter(d => d !== ds && naofiz(h.id, d)).length, nf = antesNf + (naofiz(h.id, ds) ? 1 : 0);
    const vez = hojeFeito ? f - 1 : f + antesCz + antesNf;
    return [...Array(n)].map((_, i) => bola(i < f, i === Math.min(vez, n - 1), i >= f && i < f + c, i >= f + c && i < f + c + nf)).join('');
  }
  const dias = h.frequencia === 'semana' ? semanaDe(ds).filter(d => doDia(h, d)) : [...Array(7)].map((_, i) => addDays(ds, i - 6));
  return dias.map(d => bola(feito(h.id, d), d === ds, cinza(h.id, d), naofiz(h.id, d))).join('');
}
function cardHabito(h, ds) {
  const c = h.cor || corDe(h.id);
  const ok = feito(h.id, ds), hoje = doDia(h, ds);
  const s = sequencia(h);
  let txt = s ? `${s} ${s > 1 ? 'dias seguidos' : 'dia seguido'}${ok ? '' : ' · falta hoje'}` : (ok ? 'Feito hoje' : 'Comece hoje');
  if (!hoje && !ok) txt = 'Hoje é folga' + (s ? ` · ${s} seguidos` : '');
  const n = porSemana(h);
  if (n) txt = `${feitosNaSemana(h, ds)} de ${n} nesta semana` + (s ? ` · ${plural(s, 'semana seguida', 'semanas seguidas')}` : '');
  return `<div class="hab" style="--c:${e(c)}">
    <a class="row sp" href="#/habito/${e(h.id)}" style="min-width:0"><div class="ic">${e(h.emoji || '✨')}</div>
    <div style="min-width:0"><div class="nm">${e(h.nome)}</div><div class="st">${txt}</div>
    <div class="dots">${bolinhas(h, ds)}</div></div></a>
    <div class="hacts"><button class="ck mini ${ok ? 'on' : ''}" data-act="hab" data-id="${e(h.id)}" data-d="${ds}" aria-label="Marcar"><i>✓</i></button>
    <button class="impb ${imprevisto(h.id, ds) ? 'on' : ''}" data-act="impAbrir" data-id="${e(h.id)}" data-d="${ds}" aria-label="Registrar imprevisto"><i>!</i><span>imprevisto</span></button></div></div>`;
}
// dia da revisão obrigatória no Check de hoje (provisório: último dia do mês, até decidirmos o ciclo dos pilares)
const diaRevisao = ds => addDays(ds, 1).slice(5, 7) !== ds.slice(5, 7);
function hexParaHsl(hex) {
  hex = (hex || '').replace('#', '');
  if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
  if (!/^[0-9a-f]{6}$/i.test(hex)) hex = 'A3263A';
  const r = parseInt(hex.slice(0, 2), 16) / 255, g = parseInt(hex.slice(2, 4), 16) / 255, b = parseInt(hex.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h /= 6;
  }
  return { h: h * 360, s: s * 100, l: l * 100 };
}
function hslParaHex(h, s, l) {
  h /= 360; s /= 100; l /= 100;
  let r, g, b;
  if (s === 0) r = g = b = l;
  else {
    const hue2rgb = (p, q, t) => { if (t < 0) t += 1; if (t > 1) t -= 1; if (t < 1 / 6) return p + (q - p) * 6 * t; if (t < 1 / 2) return q; if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6; return p; };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
    r = hue2rgb(p, q, h + 1 / 3); g = hue2rgb(p, q, h); b = hue2rgb(p, q, h - 1 / 3);
  }
  const t = v => Math.round(v * 255).toString(16).padStart(2, '0');
  return '#' + t(r) + t(g) + t(b);
}
// cor da chama a partir da cor do tema/projeto: sem escolher à parte
function coresChama(hex) {
  const { h, s, l } = hexParaHsl(hex);
  if (s < 8) return ['#E8470F', '#FFB321']; // tema sem cor definida: laranja padrão
  return [hslParaHex(h, Math.max(s, 65), Math.min(Math.max(l * 0.55, 26), 46)), hslParaHex((h + 18) % 360, Math.max(s, 55), Math.min(Math.max(l * 1.6 + 18, 58), 84))];
}
const CHAMA_A = 'M100-34C112-6 140-2 142 24C152 18 156 6 154-6C178 16 194 42 188 70C198 66 204 58 206 46C218 82 214 134 182 160C164 176 136 184 100 184C64 184 36 176 18 160C-14 134-18 82-6 46C-4 58 2 66 12 70C6 42 22 16 46-6C44 6 48 18 58 24C60-2 88-6 100-34z';
const CHAMA_B = 'M102-6C110 16 134 22 134 44C144 40 150 30 150 22C170 44 190 74 184 108C180 150 148 176 100 176C52 176 20 150 16 108C12 78 24 52 40 36C40 50 46 58 56 62C52 34 80 26 102-6z';
// chama ao redor do quadrado do dia de revisão, no mesmo desenho do ícone "chama"
function svgChama(cor) {
  const [fora, dentro] = coresChama(cor);
  return `<svg viewBox="-40 -50 280 250" class="chama-dia" aria-hidden="true"><path d="${CHAMA_A}" fill="${fora}"/><path d="${CHAMA_B}" fill="${dentro}"/></svg>`;
}
function calendario(mes, classe, act, id, extra) {
  const [y, m] = mes.split('-').map(Number);
  const pri = new Date(y, m - 1, 1).getDay(), n = new Date(y, m, 0).getDate();
  let h = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(x => `<div class="w">${x}</div>`).join('');
  for (let i = 0; i < pri; i++) h += '<div></div>';
  for (let d = 1; d <= n; d++) {
    const ds = `${mes}-${pad(d)}`;
    h += `<button class="${classe(ds)}" data-act="${act}" data-id="${e(id)}" data-d="${ds}">${extra ? extra(ds) : ''}${d}</button>`;
  }
  return `<div class="cal">${h}</div>`;
}
const vazio = (txt, btn) => `<div class="empty">${txt}${btn ? `<div style="margin-top:12px">${btn}</div>` : ''}</div>`;
const tileProjeto = (p, size = 48) => {
  const c = p.cor || corDe(p.id);
  const capa = p.icone === 'capa' && p.capa_url;
  const conteudo = capa ? '' : e(p.icone === 'letra' || !p.emoji ? String(p.nome || '?').trim()[0].toUpperCase() : p.emoji);
  return `<div class="ptile" ${capa ? `data-img="${e(p.capa_url)}"` : ''} style="width:${size}px;height:${size}px;border-color:${e(c)};background-color:${tint(c)};color:${e(c)}">${conteudo}</div>`;
};

/* ---------- telas ---------- */
let ST = { habMes: {}, finMes: null, projFiltro: 'todos', projMes: {}, saudeAba: 'treinos', evoAba: 'proj', ctTab: 'agenda', ctSim: '📓', ctSel: null };
let TA = null, timerTA = null;

function vInicio() {
  const nome = String(pf('nome') || '').split(' ')[0];
  const hr = new Date().getHours();
  const hoje = today();
  const habs = habitosAtivos().filter(h => doDia(h, hoje) || feito(h.id, hoje));
  const nf = habs.filter(h => feito(h.id, hoje)).length;
  const tr = treinoDoDia(hoje);
  const trFeito = tr && T('Treino_Registro').some(r => r.data === hoje && r.treino_id === tr.id);
  const ag = (DB.agenda || []).filter(a => a.dia === hoje);
  const m = hoje.slice(0, 7), L = lancs().filter(l => String(l.data).slice(0, 7) === m);
  const ent = L.filter(l => l.tipo === 'entrada').reduce((s, l) => s + num(l.valor), 0);
  const sai = L.filter(l => l.tipo !== 'entrada').reduce((s, l) => s + num(l.valor), 0);
  const projs = projetosVivos().filter(p => B(p.na_inicial));
  return topo('Melhor de Si') + `
  <div class="hello"><h1>${hr < 12 ? 'Bom dia' : hr < 18 ? 'Boa tarde' : 'Boa noite'}${nome ? ', ' + e(nome) : ''}</h1><p>${dataLonga(hoje)}</p></div>
  ${conn().url || CONTAS.ativo() ? '' : `<div class="card" style="border-color:var(--pri)"><b>Bem-vinda ao Melhor de Si 💀</b><p class="sm mut" style="margin:6px 0 12px">Conecte a sua planilha do Drive pra puxar seus hábitos, treinos, frases e finanças.</p><a class="btn sm" href="#/config">Conectar agora</a></div>`}
  ${cardFrase(fraseDoDia())}
  ${ag.length ? `<div class="lbl">Hoje na agenda</div><div class="card">${ag.map((a, i) => `<div class="ag"><div class="h">${a.inicio || 'dia todo'}</div><b style="background:${VIVID[i % 8]}"></b><div>${e(a.titulo)}${a.fim ? `<div class="xs mut">até ${a.fim}</div>` : ''}</div></div>`).join('')}</div>` : ''}
  ${tr ? `<div class="lbl">Treino de hoje</div><div class="card row" style="border-left:4px solid ${e(tr.cor || '#FF4D5E')}"><div class="sp"><b>${e(tr.nome)}</b><div class="sm mut">${e(tr.resumo || '')}</div></div>
     ${trFeito ? '<span class="chip on">Feito ✓</span>' : `<a class="btn sm" href="#/treinar/${e(tr.id)}">Treinar</a>`}</div>` : ''}
  <div class="lbl">Hábitos de hoje <a href="#/evolucao/hab">ver todos →</a></div>
  ${habs.length ? prog(nf, habs.length, habs.filter(h => cinza(h.id, hoje)).length, habs.filter(h => naofiz(h.id, hoje)).length) + habs.map(h => cardHabito(h, hoje)).join('') : vazio('Nenhum hábito pra hoje.', '<button class="btn sm" data-act="novoHabito">Criar hábito</button>')}
  <div class="lbl">Finanças de ${MESES[+m.slice(5) - 1]} <a href="#/financas">abrir →</a></div>
  <a href="#/financas" class="sum3" style="display:grid"><div><span>Entrou</span><b class="pos">${brl(ent)}</b></div><div><span>Saiu</span><b class="neg">${brl(sai)}</b></div><div><span>Sobrou</span><b>${brl(ent - sai)}</b></div></a>
  ${projs.length ? `<div class="lbl">Meus projetos <a href="#/evolucao">todos →</a></div><div class="chips">${projs.map(p => `<a class="chip" href="#/projeto/${e(p.id)}"><i style="background:${e(p.cor || corDe(p.id))}"></i>${e(p.emoji || '')} ${e(p.nome)}</a>`).join('')}</div>` : ''}
  <div style="height:20px"></div>`;
}

/* ---------- ver em quadrado ou em lista (Finanças fica como está) ---------- */
const MODO_PADRAO = { proj: 'quad', meta: 'quad', hab: 'lista', treino: 'lista', alim: 'lista', rot: 'lista', notas: 'lista', rel: 'lista', relm: 'quad' };
const modoDe = t => cfg('modo|' + t) || MODO_PADRAO[t];
const quad = t => modoDe(t) === 'quad' ? ' quad' : '';
function modoBt(t) {
  const m = modoDe(t), b = (v, nome, d) => `<button class="${m === v ? 'on' : ''}" data-act="modoVer" data-t="${t}" data-v="${v}" aria-label="${nome}" aria-pressed="${m === v}">${svgP(d)}</button>`;
  return `<div class="modo">${b('quad', 'Ver em quadrados', 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z')}${b('lista', 'Ver em lista', 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01')}</div>`;
}
function vSaude(aba) {
  if (aba === 'habitos') { setTimeout(() => location.replace('#/evolucao/hab'), 0); return ''; }
  aba = ['alimentacao', 'treinos', 'rotina'].includes(aba) ? aba : (ST.saudeAba || 'treinos'); ST.saudeAba = aba;
  const tabs = `<div class="tabs"><a href="#/saude/treinos" class="${aba === 'treinos' ? 'on' : ''}">Treinos</a><a href="#/saude/alimentacao" class="${aba === 'alimentacao' ? 'on' : ''}">Alimentação</a><a href="#/saude/rotina" class="${aba === 'rotina' ? 'on' : ''}">Rotina</a></div>`;
  return topo('Saúde') + tabs + (aba === 'alimentacao' ? abaAlimentacao() : aba === 'rotina' ? abaRotina() : abaTreinos());
}
const vAparelhos = sub => topo('Conectar aparelhos') + abaRelogio(sub);
function abaHabitos() {
  const hoje = today();
  const todos = habitosAtivos();
  const doHoje = todos.filter(h => doDia(h, hoje) || feito(h.id, hoje));
  const folga = todos.filter(h => !doHoje.includes(h));
  const pausados = T('Habitos').filter(h => !(B(h.ativo) || h.ativo === ''));
  const nf = doHoje.filter(h => feito(h.id, hoje)).length;
  return `<p class="mut sm" style="margin:0 0 10px">${dataLonga(hoje)}</p>
  ${todos.length ? prog(nf, doHoje.length, doHoje.filter(h => cinza(h.id, hoje)).length, doHoje.filter(h => naofiz(h.id, hoje)).length) + modoBt('hab') : ''}
  ${doHoje.length ? `<div class="itens${quad('hab')}">${doHoje.map(h => cardHabito(h, hoje)).join('')}</div>` : (todos.length ? '' : vazio('Você ainda não tem hábitos.', '<button class="btn sm" data-act="novoHabito">Criar o primeiro</button>'))}
  ${folga.length ? `<div class="lbl">De folga hoje</div><div class="itens${quad('hab')}">${folga.map(h => cardHabito(h, hoje)).join('')}</div>` : ''}
  ${pausados.length ? `<div class="lbl">Pausados</div><div class="card list">${pausados.map(h => `<a class="li" href="#/habito/${e(h.id)}"><span>${e(h.emoji || '✨')}</span><span class="sp">${e(h.nome)}</span><span class="mut">›</span></a>`).join('')}</div>` : ''}
  <button class="fab" data-act="novoHabito" aria-label="Novo hábito">+</button>`;
}
function vHabito(id) {
  const h = T('Habitos').find(x => x.id === id);
  if (!h) return topo('Hábito', { voltar: true }) + vazio('Hábito não encontrado.');
  const c = h.cor || corDe(h.id);
  const mes = ST.habMes[id] || today().slice(0, 7);
  const hoje = today();
  const noMes = T('Habitos_Registro').filter(r => r.habito_id === id && B(r.feito) && String(r.data).startsWith(mes)).length;
  const noAno = T('Habitos_Registro').filter(r => r.habito_id === id && B(r.feito) && String(r.data).startsWith(hoje.slice(0, 4))).length;
  const freq = h.frequencia === 'semana' ? 'Dias: ' + String(h.dias_semana || '').split(',').map(d => DOWL[d.trim()] ? DOWL[d.trim()].slice(0, 3) : '').join(', ')
    : h.frequencia === 'vezes' ? `${porSemana(h)}x por semana` : 'Todo dia';
  return topo(h.nome, { voltar: true }) + `<div style="--c:${e(c)}">
  <div class="row" style="margin:4px 0 16px"><div class="tile" style="border-color:${e(c)};background:${tint(c)}">${e(h.emoji || '✨')}</div>
   <div class="sp"><h2>${e(h.nome)}</h2><div class="sm mut">${e(freq)}${horasDe(h.lembrete).length ? ' · notificação às ' + e(horasTxt(h.lembrete)) : ''}</div></div>
   <button class="btn sm ghost" data-act="editHabito" data-id="${e(id)}">Editar</button></div>
  ${relHabitoHoje(id)}<div class="stats"><div><b>${sequencia(h)}</b><span>${porSemana(h) ? 'semanas seguidas' : 'sequência atual'}</span><span class="rec">melhor: ${melhorSeq(h)}${porSemana(h) ? ' sem.' : ''}</span></div><div><b>${noAno}</b><span>feitos no ano</span></div><div><b>${noMes}</b><span>feitos no mês</span></div></div>
  <div class="card"><div class="mes"><button class="ibtn" data-act="habMes" data-id="${e(id)}" data-n="-1">‹</button><b>${mesNome(mes)}</b><button class="ibtn" data-act="habMes" data-id="${e(id)}" data-n="1">›</button></div>
  ${calendario(mes, ds => [feito(id, ds) ? 'f' : '', ds === hoje ? 't' : '', ds > hoje ? 'n' : '', doDia(h, ds) ? '' : 'x', cinza(id, ds) ? 'cz' : '', naofiz(id, ds) ? 'nf' : ''].join(' '), 'habDia', id)}
  <p class="xs mut" style="margin:12px 0 0">Esqueceu de marcar? Toque no dia que você fez. Toque de novo pra desmarcar.</p></div>
  ${relHabitoAuto(id)}
  <div class="row" style="gap:10px;margin-top:6px"><button class="btn ghost sp" data-act="pausarHabito" data-id="${e(id)}">${B(h.ativo) || h.ativo === '' ? 'Pausar hábito' : 'Reativar hábito'}</button>
  <button class="btn danger" data-act="excluirHabito" data-id="${e(id)}">Excluir</button></div></div>`;
}

function abaTreinos() {
  const ordem = ['seg', 'ter', 'qua', 'qui', 'sex', 'sab', 'dom'];
  const ts = T('Treinos').slice().sort((a, b) => (ordem.indexOf(a.dia_semana) - ordem.indexOf(b.dia_semana)) || (num(a.ordem) - num(b.ordem)));
  const hoje = DOW[new Date().getDay()];
  return (ts.length ? modoBt('treino') + `<div class="itens${quad('treino')}">` + ts.map(t => {
    const n = exercicios(t.id).length;
    return `<a class="card row" href="#/treino/${e(t.id)}" style="display:flex;border-left:4px solid ${e(t.cor || '#FF4D5E')}">
    <div class="sp"><div class="xs mut">${e(DOWL[t.dia_semana] || t.dia_semana || '')}${t.dia_semana === hoje ? ' · <b style="color:var(--acc)">HOJE</b>' : ''}</div><b>${e(t.nome)}</b>
    <div class="sm mut">${e(t.resumo || '')}${n ? ` · ${n} exercícios` : ''}${t.duracao_min ? ` · ${e(t.duracao_min)} min` : ''}</div></div>
    ${t.dia_semana === hoje && n ? `<span class="btn sm" data-act="ir" data-h="#/treinar/${e(t.id)}">Treinar</span>` : '<span class="mut">›</span>'}</a>`;
  }).join('') + '</div>' : vazio('Nenhum treino cadastrado ainda.')) +
    `<button class="btn ghost full" data-act="novoTreino">+ Novo treino</button>
    <p class="xs mut" style="text-align:center;margin-top:14px">Toque num dia pra ver, editar, trocar a ordem ou tirar exercícios.</p>`;
}
function vTreino(id) {
  const t = T('Treinos').find(x => x.id === id);
  if (!t) return topo('Treino', { voltar: true }) + vazio('Treino não encontrado.');
  const ex = exercicios(id);
  return topo(DOWL[t.dia_semana] || 'Treino', { voltar: true }) + `
  <div class="card" style="border-left:4px solid ${e(t.cor || '#FF4D5E')}">
   <label class="f" style="margin-top:0">Nome do treino</label><input value="${e(t.nome)}" data-on="campo" data-t="Treinos" data-k="${e(id)}" data-f="nome">
   <label class="f">Resumo</label><input value="${e(t.resumo || '')}" data-on="campo" data-t="Treinos" data-k="${e(id)}" data-f="resumo">
   <div class="grid2"><div><label class="f">Dia</label><select data-on="campo" data-t="Treinos" data-k="${e(id)}" data-f="dia_semana">${DOW.map(d => `<option value="${d}" ${t.dia_semana === d ? 'selected' : ''}>${DOWL[d]}</option>`).join('')}</select></div>
   <div><label class="f">Minutos</label><input inputmode="numeric" value="${e(t.duracao_min || '')}" data-on="campo" data-t="Treinos" data-k="${e(id)}" data-f="duracao_min"></div></div>
  </div>
  ${t.aquecimento ? `<div class="li sm mut">🔥 Aquecimento: ${e(t.aquecimento)}</div>` : ''}
  <div class="lbl">Exercícios <span class="mut sm">${ex.length}</span></div>
  <div class="card list">${ex.map((x, i) => `<div class="li ex-li">${lapisEx(x)}${caveiraImg(x.nome)}
    <div class="sp" data-act="editExercicio" data-id="${e(x.id)}"><b>${e(x.nome)}</b><div class="sm mut">${e(x.series || '')} × ${e(x.reps_ou_tempo || '')}${cargaTxt(x) ? ` · ${cargaTxt(x)}` : ''}${descansoDe(x) ? ` · descanso ${descansoDe(x)}s` : ''}</div>${x.obs ? `<div class="xs mut">${e(x.obs)}</div>` : ''}</div>
    <button class="ibtn" style="width:34px;height:34px" data-act="moverEx" data-id="${e(x.id)}" data-n="-1" ${i ? '' : 'disabled'}>↑</button>
    <button class="ibtn" style="width:34px;height:34px" data-act="moverEx" data-id="${e(x.id)}" data-n="1" ${i < ex.length - 1 ? '' : 'disabled'}>↓</button>
    <button class="ibtn" style="width:34px;height:34px;color:#FF8A95" data-act="tirarEx" data-id="${e(x.id)}">×</button></div>`).join('') || '<div class="empty">Sem exercícios ainda.</div>'}</div>
  <a class="btn ghost full" href="#/exercicios/${e(id)}">+ Adicionar exercício</a>
  ${t.final ? `<div class="li sm mut">🧘 Final: ${e(t.final)}</div>` : ''}
  <div style="height:12px"></div>
  ${ex.length ? `<a class="btn full" href="#/treinar/${e(id)}">▶ Treinar agora</a>` : ''}
  <div style="height:10px"></div><button class="btn danger full" data-act="excluirTreino" data-id="${e(id)}">Excluir este treino</button>`;
}
const OBJ_DIETA = [['perder', 'Perder peso', 0.85, 'perder peso'], ['manter', 'Manter', 1, 'manter o peso'], ['ganhar', 'Ganhar massa', 1.1, 'ganhar massa']];
const emCm = v => { const n = num(v); return n > 0 && n < 3 ? Math.round(n * 100) : n; };
const objDieta = (escolhido, texto) => escolhido || (/perder|emagrec|gordura|secar/i.test(texto) ? 'perder' : /ganhar|massa|hipertrof/i.test(texto) ? 'ganhar' : 'manter');
// v(chave) devolve o campo do perfil (salvo ou o que está sendo digitado)
function calcDieta(v) {
  const peso = num(v('peso_kg')), alt = emCm(v('altura_cm')), idade = num(v('idade'));
  const nivel = String(v('nivel_atividade') || '').toLowerCase();
  const fator = /sedent/.test(nivel) ? 1.2 : /leve/.test(nivel) ? 1.375 : /intens|muito/.test(nivel) ? 1.725 : 1.55;
  const obj = OBJ_DIETA.find(o => o[0] === objDieta(v('objetivo_dieta'), String(v('objetivo') || '')));
  const r10 = n => Math.round(n / 10) * 10;
  const basal = peso && alt && idade ? r10(10 * peso + 6.25 * alt - 5 * idade + (v('sexo') === 'M' ? 5 : -161)) : 0;
  const gasto = basal ? r10(basal * fator) : 0;
  const orient = basal ? Math.max(basal, r10(gasto * obj[2])) : 0;
  const sv = String(v('meta_seguir') ?? '');
  const seguir = sv ? sv === '1' : !num(v('meta_kcal')); // quem já tinha meta própria continua com ela
  return { basal, gasto, orient, seguir, obj, meta: seguir ? orient : num(v('meta_kcal')) };
}

function abaAlimentacao() {
  const hoje = today();
  const { basal, gasto, meta } = calcDieta(pf);
  const protTxt = pf('meta_proteina_g') || '';
  const protMeta = Math.max(...(String(protTxt).match(/\d+/g) || ['0']).map(Number));
  const plano = T('Refeicoes_Plano').filter(r => B(r.ativo) || r.ativo === '').sort((a, b) => String(a.horario).localeCompare(String(b.horario)));
  const reg = id => acha('Refeicoes_Registro', hoje + '|' + id);
  const prot = plano.filter(r => reg(r.id) && B(reg(r.id).feito)).reduce((s, r) => s + num(r.proteina_g), 0);
  const agua = num((reg('agua') || {}).quantidade_l);
  const aguaMeta = num(pf('meta_agua_l')) || 3;
  const fora = T('Refeicoes_Registro').filter(r => r.data === hoje && B(r.fora_do_plano));
  const fmt = n => n.toLocaleString('pt-BR');
  return `<div class="lbl" style="margin-top:4px">Seu cálculo <a href="#/perfil">editar dados</a></div>
  ${basal ? `<div class="sum3"><div><span>Basal</span><b>≈${fmt(basal)}</b></div><div><span>Gasto do dia</span><b>≈${fmt(gasto)}</b></div><div><span>Meta</span><b style="color:var(--acc)">≈${fmt(meta)}</b></div></div>
   <p class="xs mut">Estimativa (fórmula Mifflin-St Jeor), em kcal. Um nutricionista pode ajustar pra você.</p>`
      : `<div class="card sm mut">Preencha peso, altura e idade no <a href="#/perfil" style="color:var(--acc)">Perfil</a> pra calcular seu basal.${meta ? ` Meta atual: ${fmt(meta)} kcal.` : ''}</div>`}
  <div class="card"><div class="row"><b class="sp">Proteína</b><span class="sm">${prot} g ${protMeta ? 'de ' + e(protTxt) + ' g' : ''}</span></div>
   <div class="bar" style="margin:8px 0 14px"><i style="width:${protMeta ? Math.min(100, Math.round(prot / protMeta * 100)) : 0}%;background:#FF8A3D"></i></div>
   <div class="row"><b class="sp">Água 💧</b><span class="sm">${agua.toLocaleString('pt-BR')} de ${aguaMeta.toLocaleString('pt-BR')} L</span></div>
   <div class="bar agua" style="margin:8px 0 10px"><i style="width:${Math.min(100, Math.round(agua / aguaMeta * 100))}%"></i></div>
   <div class="row"><button class="btn sm ghost" data-act="agua" data-n="-0.25">− copo</button><button class="btn sm sp" data-act="agua" data-n="0.25">+ copo (250 ml)</button><button class="btn sm ghost" data-act="agua" data-n="0.5">+ 500 ml</button></div>${blocoAgua()}</div>
  <div class="lbl">Plano de hoje <button data-act="novaRefeicao">+ refeição</button></div>
  ${plano.length ? blocoRefeicoes() : ''}
  ${plano.length ? modoBt('alim') + `<div class="itens${quad('alim')}">` + plano.map(r => {
    const ok = reg(r.id) && B(reg(r.id).feito);
    return `<div class="hab" style="--c:#FFB703"><div class="sp" data-act="editRefeicao" data-id="${e(r.id)}"><div class="xs mut">${e(r.horario || '')}</div><div class="nm">${e(r.nome)}</div><div class="sm mut">${e([r.descricao, num(r.proteina_g) ? r.proteina_g + ' g prot.' : ''].filter(Boolean).join(' · '))}</div></div>
    <button class="ck ${ok ? 'on' : ''}" data-act="refeicao" data-id="${e(r.id)}">✓</button></div>`;
  }).join('') + '</div>' : vazio('Sem plano de refeições ainda.')}
  <div class="lbl">Fora do plano</div>
  ${fora.map(r => `<div class="card row"><div class="sp">${e(r.descricao)}${num(r.kcal) ? ` <span class="mut sm">· ${e(r.kcal)} kcal</span>` : ''}</div><button class="ibtn" data-act="tirarFora" data-id="${e(r.refeicao_id)}">×</button></div>`).join('')}
  <button class="btn ghost full" data-act="anotarFora">+ Anotar o que comi fora do plano</button>
  <div style="height:16px"></div>`;
}

/* ---------- rosca das despesas: mês em cima, valor no centro, legendas embaixo ---------- */
let ROSCA = null;
const mesTitulo = m => { const n = MESES[+m.slice(5, 7) - 1]; return n[0].toUpperCase() + n.slice(1); };
const pctCat = (v, tot) => tot ? Math.round(v / tot * 100) : 0;
function roscaSvg(m, cats, tot, toque) {
  let acc = 0;
  const C = 2 * Math.PI * 100;
  const arcos = cats.map(([c, v]) => {
    const len = tot ? v / tot * C : 0, vao = cats.length > 1 ? 3 : 0;
    const s = `<circle class="fatia" ${toque ? `data-act="finCat" data-v="${e(c)}"` : ''} cx="130" cy="130" r="100" fill="none" stroke="${e(corCat(c))}" stroke-width="34" stroke-dasharray="${Math.max(len - vao, 1).toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-acc).toFixed(2)}"/>`;
    acc += len; return s;
  }).join('');
  return `<svg class="rosca" viewBox="0 0 260 260" role="img" aria-label="Despesas de ${mesTitulo(m)}: ${brl(tot)}">
  <g transform="rotate(-90 130 130)"><circle cx="130" cy="130" r="100" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="34"/>${arcos}</g>
  <g class="meio">${roscaMeio(mesTitulo(m), brl(tot), 'Despesas')}</g></svg>`;
}
// texto do meio; nome comprido de categoria quebra em duas linhas
function roscaMeio(cima, valor, baixo) {
  let linhas = [cima];
  if (cima.length > 16 && cima.includes(' ')) {
    const esp = [...cima.matchAll(/ /g)].map(x => x.index).sort((a, b) => Math.abs(a - cima.length / 2) - Math.abs(b - cima.length / 2))[0];
    linhas = [cima.slice(0, esp), cima.slice(esp + 1)];
  }
  const tit = linhas.map((l, i) => `<text x="130" y="${104 - (linhas.length - 1 - i) * 17}" font-size="${linhas.length > 1 ? 13 : 15}" class="m">${e(l)}</text>`).join('');
  return `${tit}<text x="130" y="139" font-size="${valor.length > 12 ? 22 : 26}" class="v">${e(valor)}</text><text x="130" y="165" font-size="15" class="m">${e(baixo)}</text>`;
}
function roscaHtml(m, cats, tot) {
  ROSCA = { m, cats, tot };
  if (!cats.some(([c]) => c === ST.catSel)) ST.catSel = null;
  return `${roscaSvg(m, cats, tot, true)}
  <div class="leg">${cats.map(([c, v]) => `<div class="lg" data-act="finCat" data-v="${e(c)}"><div class="row"><span class="sp">${e(c)}</span><span class="val">${brl(v)} <span class="mut">${pctCat(v, tot)}%</span></span></div><div class="bar"><i style="width:${tot ? v / tot * 100 : 0}%;background:${e(corCat(c))}"></i></div></div>`).join('')}</div>
  ${cats.length > 7 ? '<div class="xs mut leg-dica">arraste pra ver mais</div>' : ''}`;
}
function pintaRosca() {
  const leg = $('.leg'); if (!leg || !ROSCA) return;
  const { m, cats, tot } = ROSCA, sel = cats.find(([c]) => c === ST.catSel);
  document.querySelectorAll('.rosca .fatia').forEach(f => { f.classList.toggle('on', !!sel && f.dataset.v === sel[0]); f.classList.toggle('off', !!sel && f.dataset.v !== sel[0]); });
  leg.querySelectorAll('.lg').forEach(l => l.classList.toggle('on', !!sel && l.dataset.v === sel[0]));
  $('.rosca .meio').innerHTML = sel ? roscaMeio(sel[0], brl(sel[1]), pctCat(sel[1], tot) + '% do total') : roscaMeio(mesTitulo(m), brl(tot), 'Despesas');
}
// mais de 7 categorias: mostra 7 e o resto rola
function ajustaRosca() {
  const leg = $('.leg'); if (!leg) return;
  const l = leg.querySelectorAll('.lg');
  if (l.length > 7) leg.style.maxHeight = (l[7].offsetTop - l[0].offsetTop) + 'px';
  leg.scrollTop = ST.legTopo || 0;
  leg.onscroll = () => { ST.legTopo = leg.scrollTop; };
  pintaRosca();
}
function vFinancas() {
  const m = ST.finMes || today().slice(0, 7);
  const L = lancsDoMes(m).sort((a, b) => String(b.data).localeCompare(String(a.data)));
  const ent = L.filter(l => l.tipo === 'entrada').reduce((s, l) => s + num(l.valor), 0);
  const saidas = L.filter(l => l.tipo !== 'entrada');
  const sai = saidas.reduce((s, l) => s + num(l.valor), 0);
  const porCat = {};
  saidas.forEach(l => { const c = l.categoria || 'Outros'; porCat[c] = (porCat[c] || 0) + num(l.valor); });
  const cats = Object.entries(porCat).sort((a, b) => b[1] - a[1]);
  const limites = T('Fin_Categorias').filter(c => num(c.limite_mensal) > 0 && c.tipo !== 'entrada');
  const meses = [0, 1, 2].map(i => mesAdd(m, i)), porMes = meses.map(mm => mm === m ? L : lancsDoMes(mm));
  const nomes = cartoesAtivos().map(c => c.nome);
  porMes.forEach(x => x.forEach(l => { if (l.tipo !== 'entrada' && l.cartao && !nomes.includes(l.cartao)) nomes.push(l.cartao); }));
  const grupos = nomes.filter(n => !solto(n)).map(n => cartaoHtml(n, m, meses, porMes)).join('');
  const carteira = saidas.filter(l => solto(l.cartao)), entradas = L.filter(l => l.tipo === 'entrada');
  const lista = (titulo, itens, nada) => `<div class="lbl">${titulo} <span class="mut sm">${brl(itens.reduce((s, l) => s + num(l.valor), 0))}</span></div>
  <div class="card list">${itens.length ? itens.map(linhaLanc).join('') : `<div class="empty">${nada}</div>`}</div>`;
  const prox = contasAPagar();
  return topo('Finanças') + `
  <div class="mes"><button class="ibtn" data-act="finMes" data-n="-1">‹</button><b>${mesNome(m)}</b><button class="ibtn" data-act="finMes" data-n="1">›</button></div>
  <div class="sum3"><div><span>Entrou</span><b class="pos">${brl(ent)}</b></div><div><span>Saiu</span><b class="neg">${brl(sai)}</b></div><div><span>Sobrou</span><b>${brl(ent - sai)}</b></div></div>
  <div class="lbl">Pra onde foi</div>
  <div class="card">${cats.length ? roscaHtml(m, cats, sai) : '<div class="empty">Nenhum gasto neste mês.</div>'}</div>
  ${limites.length ? `<div class="lbl">Limites <a href="#/categorias">editar</a></div><div class="card">${limites.map(c => {
    const g = porCat[c.nome] || 0, p = g / num(c.limite_mensal) * 100;
    return `<div style="margin-bottom:12px"><div class="row sm"><i style="width:9px;height:9px;border-radius:50%;background:${e(c.cor)}"></i><b class="sp">${e(c.nome)}</b><span class="${p >= 100 ? 'neg' : p >= 80 ? '' : 'mut'}">${brl(g)} de ${brl(c.limite_mensal)}</span></div>
    <div class="bar" style="margin-top:6px"><i style="width:${Math.min(100, p)}%;background:${p >= 100 ? '#FF4D5E' : e(c.cor)}"></i></div></div>`;
  }).join('')}</div>` : ''}
  <div class="lbl">Cartões <a data-act="escolherCartoes">escolher</a></div>
  ${grupos || `<button class="btn ghost full" data-act="escolherCartoes">Escolher cartões</button>`}
  ${lista('Carteira', carteira, 'Nada na carteira neste mês.')}
  ${lista('Entradas', entradas, 'Nenhuma entrada neste mês.')}
  <div class="lbl">Contas a pagar <a href="#/contas">contas fixas</a></div><div class="card list rolavel">${prox.map(linhaConta).join('') || '<div class="empty">Tudo pago 🙌</div>'}</div>
  <div class="grid2" style="margin-top:4px"><a class="btn ghost" href="#/categorias">Categorias</a><a class="btn ghost" href="#/caixinhas">Caixinhas</a><a class="btn ghost" href="#/contas">Contas fixas</a><a class="btn ghost" href="#/cartoes">Cartões</a></div>
  <button class="fab" data-act="novoLanc" aria-label="Novo lançamento">+</button><div style="height:20px"></div>`;
}
// sem cartão (ou Carteira) é pago um por um
const solto = nome => !nome || nome === 'Carteira';
const rotuloCat = l => (l.categoria || '') + (subDe(l) ? ' › ' + subDe(l) : '');
const linhaLanc = l => `<div class="li arrasta quebra" data-act="verLanc" data-id="${e(l.id)}" data-pagar="${e(l.id)}"><i style="width:10px;height:10px;border-radius:50%;background:${e(corCat(l.categoria))};flex:none"></i>
  <div class="sp"><b>${e(l.descricao || l.categoria)}</b><div class="xs mut">${dm(l.data)} · ${e(rotuloCat(l))}${l.tipo === 'entrada' && l.cartao ? ' · ' + e(l.cartao) : ''}</div><div class="xs" style="color:${situacao(l)[1]}">● ${situacao(l)[0]}</div></div>
  <b class="${l.tipo === 'entrada' ? 'pos' : 'neg'}" style="white-space:nowrap">${l.tipo === 'entrada' ? '+' : '−'}${brl(l.valor)}</b>
  <button class="ck pg ${pago(l.id) ? 'on' : ''}" data-act="pagar" data-id="${e(l.id)}" aria-label="${l.tipo === 'entrada' ? 'Marcar recebido' : 'Marcar pago'}">✓</button></div>`;
const doCartao = (lista, nome) => lista.filter(l => l.tipo !== 'entrada' && l.cartao === nome);
// dia em que a fatura do mês vence (sem dia cadastrado, fim do mês)
function venceEm(nome, m) {
  const dia = num((acha('Fin_Cartoes', nome) || {}).dia_vencimento);
  return dia ? m + '-' + pad(Math.min(dia, +fimMes(m).slice(8))) : fimMes(m);
}
// tudo que falta pagar até daqui a 30 dias: cada cartão vira uma linha só, o resto vai um a um
function contasAPagar() {
  const ate = addDays(today(), 30), atual = today().slice(0, 7), out = [];
  [-1, 0, 1].map(i => mesAdd(atual, i)).forEach(m => {
    const faturas = {};
    lancsDoMes(m).forEach(l => {
      if (l.tipo === 'entrada' || pago(l.id)) return;
      if (!solto(l.cartao)) return (faturas[l.cartao] = faturas[l.cartao] || []).push(l);
      const data = String(l.data).slice(0, 10);
      if (data <= ate) out.push({ id: l.id, nome: l.descricao || l.categoria, data, valor: num(l.valor), cor: corCat(l.categoria) });
    });
    Object.entries(faturas).forEach(([nome, itens]) => {
      const data = venceEm(nome, m);
      if (data <= ate) out.push({ cartao: nome, mes: m, nome, data, valor: itens.reduce((t, l) => t + num(l.valor), 0), cor: (acha('Fin_Cartoes', nome) || {}).cor || '#888' });
    });
  });
  return out.sort((a, b) => a.data.localeCompare(b.data));
}
function quandoVence(data) {
  const n = diasAte(data);
  return n < 0 ? ['atrasada · venceu ' + dm(data), 'var(--neg)'] : n === 0 ? ['vence hoje', 'var(--neg)'] : n === 1 ? ['vence amanhã', 'var(--neg)'] : ['vence ' + dm(data), n <= 3 ? 'var(--neg)' : 'var(--mut)'];
}
const linhaConta = c => { const [txt, cor] = quandoVence(c.data); return `<div class="li quebra"><i style="width:${c.cartao ? '4px;height:30px;border-radius:2px' : '10px;height:10px;border-radius:50%'};background:${e(c.cor)};flex:none"></i>
  <div class="sp"><b>${e(c.nome)}</b><div class="xs" style="color:${cor}">${txt}</div></div><b style="white-space:nowrap">${brl(c.valor)}</b>
  <button class="ck pg" ${c.cartao ? `data-act="pagarFatura" data-v="${e(c.cartao)}" data-m="${c.mes}"` : `data-act="pagar" data-id="${e(c.id)}"`} aria-label="Marcar ${e(c.nome)} como pago">✓</button></div>`; };
function pagarFatura(nome, m) {
  doCartao(lancsDoMes(m), nome).forEach(l => {
    if (pago(l.id)) return;
    if (!acha('Fin_Lancamentos', l.id)) put('Fin_Lancamentos', l);
    setCfg('pago|' + l.id, '1');
  });
  render(); toast(nome + ' pago ✓');
}
function cartaoHtml(nome, m, meses, porMes) {
  const c = T('Fin_Cartoes').find(x => x.nome === nome) || {};
  const itens = doCartao(porMes[0], nome), soma = x => x.reduce((s, l) => s + num(l.valor), 0);
  const total = soma(itens), falta = soma(itens.filter(l => !pago(l.id))), quitado = itens.length > 0 && itens.every(l => pago(l.id));
  const vence = venceEm(nome, m);
  const [txt, cor] = quitado ? ['Pago', 'var(--pos)'] : vence < today() ? ['Atrasado', 'var(--neg)'] : ['Não pago', '#FFB703'];
  const aberto = !!(ST.cartAberto || {})[nome];
  return `<div class="card cart arrasta" data-cartao="${e(nome)}" style="border-left-color:${e(c.cor || '#888')}">
  <div class="row" data-act="cartAbrir" data-v="${e(nome)}" style="gap:12px"><div class="sp" style="min-width:0"><b>${e(nome)}</b> <span class="mut">${aberto ? '▾' : '▸'}</span>
    <div class="xs mut">${c.dia_vencimento ? 'vence dia ' + e(c.dia_vencimento) + ' · ' : ''}${plural(itens.length, 'cobrança', 'cobranças')}</div>
    ${itens.length ? `<div class="xs" style="color:${cor}">● ${txt}${!quitado && falta < total ? ' · falta ' + brl(falta) : ''}</div>` : ''}</div>
   <button type="button" class="ibtn" style="width:34px;height:34px;flex:none" data-act="editarCartao" data-v="${e(nome)}" aria-label="Editar ${e(nome)}">✎</button>
   <b style="white-space:nowrap">${brl(total)}</b>${itens.length ? `<button class="ck pg ${quitado ? 'on' : ''}" data-act="pagarCartao" data-v="${e(nome)}" aria-label="Marcar ${e(nome)} como pago">✓</button>` : ''}</div>
  <div class="xs mut" style="margin-top:8px">${[1, 2].map(i => `${MESES[+meses[i].slice(5) - 1].slice(0, 3)} ${brl(soma(doCartao(porMes[i], nome)))}`).join(' · ')}</div>
  ${aberto ? `<div class="list dentro">${itens.map(l => `<div class="li quebra" data-act="verLanc" data-id="${e(l.id)}"><i style="width:8px;height:8px;border-radius:50%;background:${e(corCat(l.categoria))};flex:none"></i>
     <div class="sp"><b class="sm">${e(l.descricao || l.categoria)}</b><div class="xs mut">${dm(l.data)} · ${e(rotuloCat(l))}</div></div>
     <span class="sm" style="white-space:nowrap">${pago(l.id) ? '<span class="pos">✓</span> ' : ''}${brl(l.valor)}</span></div>`).join('') || '<div class="empty">Nada neste mês.</div>'}</div>
   <button class="btn ghost full sm" data-act="novoNoCartao" data-v="${e(nome)}">+ Adicionar cobrança</button>` : ''}</div>`;
}
function folhaCartao(nome) {
  const c = (nome && acha('Fin_Cartoes', nome)) || { cor: VIVID[2] };
  const fixo = nome === 'Carteira';
  folha(`<h2>${nome ? 'Editar cartão' : 'Novo cartão'}</h2><form onsubmit="return false">
  <label class="f">Nome</label><input name="nome" value="${e(nome || '')}" ${fixo ? 'readonly' : ''} required>
  <label class="f">Cor</label>${corPicks(c.cor || VIVID[2])}
  <label class="f">Vence dia</label><input name="dia_vencimento" inputmode="numeric" placeholder="Ex.: 14" value="${e(c.dia_vencimento || '')}">
  <div style="height:16px"></div><button class="btn full" data-act="salvarCartao" data-v="${e(nome || '')}">${nome ? 'Salvar' : 'Criar'}</button></form>`);
}
function quitarCartao(nome, desfazer) {
  const itens = doCartao(lancsDoMes(ST.finMes || today().slice(0, 7)), nome); if (!itens.length) return;
  const quitado = itens.every(l => pago(l.id));
  if (quitado && !desfazer) return toast('Já está pago');
  itens.forEach(l => {
    if (quitado) return apaga('Config', { chave: 'pago|' + l.id });
    if (!acha('Fin_Lancamentos', l.id)) put('Fin_Lancamentos', l);
    if (!pago(l.id)) setCfg('pago|' + l.id, '1');
  });
  render(); toast(quitado ? nome + ': desmarcado' : nome + ' pago ✓');
}

/* arrastar da direita pra esquerda = marcar como pago */
let arr = null, fimArrasto = -1000;
document.addEventListener('touchstart', ev => {
  const el = ev.target.closest && ev.target.closest('.arrasta');
  arr = el && ev.touches.length === 1 ? { el, x: ev.touches[0].clientX, y: ev.touches[0].clientY, dx: 0, lado: null } : null;
}, { passive: true });
document.addEventListener('touchmove', ev => {
  if (!arr) return;
  const dx = ev.touches[0].clientX - arr.x, dy = ev.touches[0].clientY - arr.y;
  if (arr.lado === null && Math.hypot(dx, dy) > 10) arr.lado = Math.abs(dx) > Math.abs(dy) * 1.4 && dx < 0;
  if (!arr.lado) return;
  arr.dx = Math.max(-120, Math.min(0, dx));
  arr.el.style.transition = 'none'; arr.el.style.transform = `translateX(${arr.dx}px)`;
  arr.el.classList.toggle('vai', arr.dx <= -80);
}, { passive: true });
function soltarArrasto(ev) {
  const a = arr; arr = null; if (!a || !a.lado) return;
  fimArrasto = performance.now();
  a.el.style.transition = ''; a.el.style.transform = ''; a.el.classList.remove('vai');
  if (ev.type !== 'touchend' || a.dx > -80) return;
  if (a.el.dataset.cartao) return quitarCartao(a.el.dataset.cartao);
  const id = a.el.dataset.pagar;
  if (pago(id)) return toast('Já está marcado');
  ACT.pagar({ id }); toast('Marcado ✓');
}
document.addEventListener('touchend', soltarArrasto);
document.addEventListener('touchcancel', soltarArrasto);
// o dedo que arrastou não conta como toque
document.addEventListener('click', ev => { if (performance.now() - fimArrasto < 350) { ev.stopPropagation(); ev.preventDefault(); } }, true);

function vCategorias() {
  const cs = T('Fin_Categorias').slice().sort((a, b) => num(a.ordem) - num(b.ordem));
  return topo('Categorias', { voltar: true }) + `<p class="sm mut">Toque na bolinha pra trocar a cor. O limite é em reais, por mês.</p>
  <div class="card list">${cs.map(c => `<div class="li"><input type="color" value="${e(c.cor || '#888888')}" style="width:42px;flex:none" data-on="campo" data-t="Fin_Categorias" data-k="${e(c.nome)}" data-f="cor">
   <div class="sp"><b>${e(c.nome)}</b><div class="xs mut" data-act="subsVer" data-v="${e(c.nome)}">${c.tipo === 'entrada' ? 'entrada' : 'gasto'} · ${plural(subsDe(c.nome).length, 'subcategoria', 'subcategorias')} ›</div></div>
   ${c.tipo === 'entrada' ? '' : `<input inputmode="decimal" placeholder="limite" style="width:110px" value="${num(c.limite_mensal) ? e(c.limite_mensal) : ''}" data-on="campoNum" data-t="Fin_Categorias" data-k="${e(c.nome)}" data-f="limite_mensal">`}
   <button class="ibtn" style="width:34px;height:34px;color:#FF8A95" data-act="tirarCat" data-id="${e(c.nome)}">×</button></div>`).join('')}</div>
  <button class="btn ghost full" data-act="novaCat">+ Nova categoria</button>`;
}
function vCartoes() {
  const cs = T('Fin_Cartoes');
  return topo('Cartões', { voltar: true }) + `<p class="sm mut">Cada gasto ou entrada fica no banco que você escolher.</p>
  ${cs.map(c => `<div class="card cart" style="border-left-color:${e(c.cor || '#888')}"><div class="row"><b class="sp">${e(c.nome)}</b><input type="color" value="${e(c.cor || '#888888')}" style="width:42px" data-on="campo" data-t="Fin_Cartoes" data-k="${e(c.nome)}" data-f="cor"></div>
   <div><label class="f">Vence dia</label><input inputmode="numeric" value="${e(c.dia_vencimento || '')}" data-on="campoNum" data-t="Fin_Cartoes" data-k="${e(c.nome)}" data-f="dia_vencimento"></div>
   <label class="f">Limite (R$)</label><input inputmode="decimal" value="${e(c.limite || '')}" data-on="campoNum" data-t="Fin_Cartoes" data-k="${e(c.nome)}" data-f="limite">
   <div class="row" style="margin-top:12px"><label class="sm row sp"><input type="checkbox" ${B(c.ativo) || c.ativo === '' ? 'checked' : ''} data-on="campoBool" data-t="Fin_Cartoes" data-k="${e(c.nome)}" data-f="ativo"> Em uso</label>
   <button class="btn sm ghost" data-act="editarCartao" data-v="${e(c.nome)}">Editar</button><button class="btn sm danger" data-act="tirarCartao" data-id="${e(c.nome)}">Excluir</button></div></div>`).join('')}
  <button class="btn ghost full" data-act="novoCartao">+ Novo cartão</button>`;
}
function vContas() {
  const rs = T('Fin_Recorrentes');
  return topo('Contas fixas', { voltar: true }) + `<p class="sm mut">Elas entram sozinhas no mês certo; é só marcar quando pagar. No dia, o celular te lembra.</p>
  <div class="card list">${rs.length ? rs.map(r => `<div class="li"><i style="width:10px;height:10px;border-radius:50%;background:${e(corCat(r.categoria))};flex:none"></i>
   <div class="sp"><b>${e(r.descricao)}</b><div class="xs mut">${brl(r.valor)} · ${e(r.frequencia || 'mensal')} · desde ${dm(r.inicio)}${num(r.parcelas_total) ? ' · ' + num(r.parcelas_total) + ' vezes' : ''}${r.cartao ? ' · ' + e(r.cartao) : ''}</div></div>
   <label class="row xs"><input type="checkbox" ${B(r.ativo) ? 'checked' : ''} data-on="campoBool" data-t="Fin_Recorrentes" data-k="${e(r.id)}" data-f="ativo"> ativa</label>
   <button class="ibtn" style="width:34px;height:34px;color:#FF8A95" data-act="tirarConta" data-id="${e(r.id)}">×</button></div>`).join('') : '<div class="empty">Nenhuma conta fixa.</div>'}</div>
  <button class="btn ghost full" data-act="novoLanc" data-rep="fixa">+ Nova conta fixa</button>`;
}
function vCaixinhas() {
  const cx = T('Fin_Caixinhas');
  return topo('Caixinhas', { voltar: true }) + (cx.length ? cx.map(c => {
    const p = num(c.meta_valor) ? num(c.guardado) / num(c.meta_valor) * 100 : 0; const cor = c.cor || corDe(c.id);
    return `<div class="card meta-foto" ${fundoAttr(c.id, cor)}><div class="row"><div class="tile" style="border-color:${e(cor)};background:#141213">${e(c.emoji || '💰')}</div><span class="sp"></span><button class="btn sm" data-act="guardar" data-id="${e(c.id)}">+ / −</button></div>
    <div class="meta-pe"><div class="wl">Meu sonho</div><b class="meta-nome">${e(c.nome)}</b>
    ${num(c.meta_valor) ? `<div class="row"><div class="bar sp" style="background:rgba(0,0,0,.65)"><i style="width:${Math.min(100, p)}%;background:${e(barraCss(cor))}"></i></div><b class="wbig contorno">${Math.min(100, Math.round(p))}%</b></div>` : ''}
    <div class="xs">${brl(c.guardado)}${num(c.meta_valor) ? ' de ' + brl(c.meta_valor) : ' guardados'}${c.prazo ? ' · até ' + dm(c.prazo) + '/' + String(c.prazo).slice(2, 4) : ''}</div>
    <div class="row" style="margin-top:10px"><button class="btn sm ghost" data-act="editCaixinha" data-id="${e(c.id)}">Editar</button><span class="sp"></span><button class="btn sm danger" data-act="tirarCaixinha" data-id="${e(c.id)}">Excluir</button></div></div></div>`;
  }).join('') : vazio('Nenhuma caixinha ainda. Crie uma ou me fale no Claude.')) +
    `<button class="btn ghost full" data-act="editCaixinha">+ Nova caixinha</button>`;
}

function vEvolucao(aba) {
  aba = ['proj', 'meta', 'hab'].includes(aba) ? aba : (ST.evoAba || 'proj'); ST.evoAba = aba;
  const tabs = `<div class="tabs">${[['proj', 'Projetos'], ['meta', 'Metas'], ['hab', 'Hábitos']].map(([id, n]) => `<a href="#/evolucao/${id}" class="${aba === id ? 'on' : ''}">${n}</a>`).join('')}</div>`;
  if (aba === 'hab') return topo('Evolução') + tabs + abaHabitos();
  const tipo = aba === 'meta' ? 'meta' : 'projeto', f = ST.projFiltro;
  const ps = projetosVivos().filter(p => (p.tipo || 'projeto') === tipo && (tipo === 'meta' || f === 'todos' || statusDe(p) === f));
  const lix = T('Projetos').filter(p => p.excluido_em).length;
  const novo = `<button class="btn sm" data-act="novoProjeto" data-v="${tipo}">Criar ${tipo === 'meta' ? 'meta' : 'projeto'}</button>`;
  return topo('Evolução') + tabs + `<p class="mut sm" style="margin:0 0 10px">${TIPOS[tipo][2]}</p>${tipo === 'projeto' ? botaoSugeridos() : ''}
  <div class="chips" style="margin-bottom:14px;${tipo === 'meta' ? 'display:none' : ''}">${['todos', ...Object.keys(STATUS)].map(s => `<button class="chip ${f === s ? 'on' : ''}" data-act="projFiltro" data-v="${s}">${s === 'todos' ? 'Todos' : STATUS[s]}</button>`).join('')}</div>
  ${ps.length ? modoBt(tipo === 'meta' ? 'meta' : 'proj') : ''}
  ${ps.length ? modoDe(tipo === 'meta' ? 'meta' : 'proj') === 'lista' ? `<div class="card list">${ps.map(p => `<a class="li" href="#/projeto/${e(p.id)}"><i class="pponto" style="background:${e(p.cor || corDe(p.id))}"></i><span class="sp">${e(p.nome)}${tipo === 'meta' ? metaBarra(metaDe(p), p.cor || corDe(p.id)) : ''}</span><span class="mut">›</span></a>`).join('')}</div>` : `<div class="pgrid">${ps.map(p => `<a class="pcard" href="#/projeto/${e(p.id)}">${cfg('fundo|' + p.id) ? `<div class="cap" ${fundoAttr(p.id, p.cor || corDe(p.id))}></div>` : p.capa_url && p.icone !== 'capa' ? `<div class="cap" data-img="${e(p.capa_url)}"></div>` : ''}
    ${tileProjeto(p)}<b>${e(p.nome)}</b>${tipo === 'meta' ? metaBarra(metaDe(p), p.cor || corDe(p.id)) : `<span class="badge ${statusDe(p)}">${STATUS[statusDe(p)]}</span>`}</a>`).join('')}</div>` : vazio(tipo === 'meta' ? 'Nenhuma meta aqui.' : 'Nenhum projeto aqui.', novo)}
  <div style="text-align:center;margin-top:18px"><a class="sm mut" href="#/lixeira">🗑 Lixeira${lix ? ` (${lix})` : ''}</a></div>
  <button class="fab" data-act="novoProjeto" data-v="${tipo}" aria-label="Criar">+</button>`;
}
function vProjeto(id) {
  const p = T('Projetos').find(x => x.id === id);
  if (!p) return topo('Projeto', { voltar: true }) + vazio('Projeto não encontrado.');
  if (p.tipo === 'meta') return vMeta(p);
  const c = p.cor || corDe(p.id);
  const mod = modeloDe(p.modelo), ehSugerido = (meuCaveira() || {}).id === id;
  const itens = T('Projetos_Itens').filter(i => i.projeto_id === id).sort((a, b) => num(a.ordem) - num(b.ordem));
  const hoje = today();
  const chk = ds => { const r = acha('Projetos_Checks', ds + '|' + id + '|dia'); return !!(r && B(r.feito)); };
  let seq = 0; { let d = chk(hoje) ? hoje : addDays(hoje, -1); while (chk(d) && seq < 2000) { seq++; d = addDays(d, -1); } }
  const mes = ST.projMes[id] || hoje.slice(0, 7);
  return topo(p.nome, { voltar: true }) + `
  ${cfg('fundo|' + p.id) ? `<div class="hero" ${fundoAttr(p.id, c)}></div>` : p.capa_url ? `<div class="hero" data-img="${e(p.capa_url)}"></div>` : ''}
  <div class="row" style="padding:0 6px;margin-bottom:12px">${tileProjeto(Object.assign({}, p, { icone: p.icone === 'capa' ? 'emoji' : p.icone }), 64)}
   <div class="sp" style="${p.capa_url || cfg('fundo|' + p.id) ? 'padding-top:30px' : ''}"><h1 style="font-size:22px">${e(p.nome)}</h1><div class="sm mut">${e(p.descricao || '')}</div></div></div>
  <div class="chips" style="margin-bottom:12px">${Object.keys(STATUS).map(s => `<button class="chip ${statusDe(p) === s ? 'on' : ''}" data-act="projStatus" data-id="${e(id)}" data-v="${s}">${STATUS[s]}</button>`).join('')}</div>
  ${ehSugerido && typeof CONTAS !== 'undefined' && CONTAS.publicarMolde && CONTAS.ehDev() ? '<p class="xs mut">Este é o seu Modo caveira: as tarefas e a descrição vão pra quem escolher o sugerido. Reflexões são só suas.</p>' : ''}
  ${ehSugerido ? cardPilares() : ''}
  ${p.modelo === 'desafio' && !ehSugerido ? `<div class="lbl">Check de hoje</div>
   <div class="card" style="--c:${e(c)}"><div class="row"><div class="sp"><div class="big">${seq} ${seq === 1 ? 'dia' : 'dias'}</div><div class="sm mut">de sequência</div></div>
   <button class="ck ${chk(hoje) ? 'on' : ''}" style="width:60px;height:60px" data-act="projCheck" data-id="${e(id)}" data-d="${hoje}">✓</button></div>
   <div class="mes" style="margin-top:12px"><button class="ibtn" data-act="projMes" data-id="${e(id)}" data-n="-1">‹</button><b>${mesNome(mes)}</b><button class="ibtn" data-act="projMes" data-id="${e(id)}" data-n="1">›</button></div>
   ${calendario(mes, ds => [chk(ds) ? 'f' : '', ds === hoje ? 't' : '', ds > hoje ? 'n' : '', diaRevisao(ds) ? 'rev' : ''].join(' '), 'projCheck', id, ds => diaRevisao(ds) ? svgChama(c) : '')}</div>` : ''}
  ${secoesProjeto(p, c, itens)}
  ${anexosProjeto(p, itens)}
  <div class="lbl">Ajustes</div>
  <div class="card">
   <label class="row" style="justify-content:space-between"><span>Mostrar na Início</span><input type="checkbox" ${B(p.na_inicial) ? 'checked' : ''} data-on="campoBool" data-t="Projetos" data-k="${e(id)}" data-f="na_inicial"></label>
   ${linhaHorarios(p)}
   <label class="f">Link do Notion</label><div class="row"><input value="${e(p.notion_url || '')}" placeholder="https://…" data-on="campo" data-t="Projetos" data-k="${e(id)}" data-f="notion_url">${p.notion_url ? `<a class="btn sm ghost" target="_blank" rel="noopener" href="${e(p.notion_url)}">Abrir</a>` : ''}</div>
   <div class="row" style="margin-top:14px"><button class="btn sm ghost sp" data-act="editProjeto" data-id="${e(id)}">Nome, ícone e capa</button><button class="btn sm danger" data-act="lixoProjeto" data-id="${e(id)}">Excluir</button></div>
  </div><div style="height:16px"></div>`;
}
function vLixeira() {
  const ps = T('Projetos').filter(p => p.excluido_em);
  return topo('Lixeira', { voltar: true }) + `<p class="sm mut">Projetos excluídos ficam aqui 30 dias e depois somem de vez.</p>
  <div class="card list">${ps.length ? ps.map(p => `<div class="li">${tileProjeto(p, 40)}<div class="sp"><b>${e(p.nome)}</b><div class="xs mut">some em ${dm(addDays(p.excluido_em, 30))}</div></div>
   <button class="btn sm ghost" data-act="restaurarProjeto" data-id="${e(p.id)}">Restaurar</button><button class="ibtn" style="width:34px;height:34px;color:#FF8A95" data-act="apagarProjeto" data-id="${e(p.id)}">×</button></div>`).join('') : '<div class="empty">Lixeira vazia.</div>'}</div>`;
}

function vPerfil() {
  const v = k => e(pf(k) || '');
  const foto = pf('foto_url');
  const campo = (k, rot, ph = '', tipo = 'text', im = '') => `<div><label class="f">${rot}</label><input name="${k}" type="${tipo}" ${im ? `inputmode="${im}"` : ''} placeholder="${e(ph)}" value="${v(k)}"></div>`;
  const ult = T('Medidas').slice().sort((a, b) => String(b.data).localeCompare(String(a.data))).slice(0, 5);
  const d = calcDieta(pf);
  const nivel = String(pf('nivel_atividade') || 'leve').toLowerCase();
  const niveis = [['sedentário', 'Parada'], ['leve (1 a 3x por semana)', 'Leve'], ['moderado (3 a 5x por semana)', 'Média'], ['intenso (6 a 7x por semana)', 'Intensa']];
  const altura = emCm(pf('altura_cm')) || '';
  return topo('Perfil', { voltar: true }) + `<form id="fPerfil" onsubmit="return false">
  <div style="text-align:center;margin:6px 0 10px"><label style="display:inline-block;cursor:pointer"><div class="avatar" style="width:96px;height:96px;font-size:30px;margin:0 auto">${foto ? `<img data-img="${e(foto)}" alt="">` : '📷'}</div>
   <input type="file" accept="image/*" hidden data-on="fotoPerfil"><div class="xs mut" style="margin-top:6px">trocar foto</div></label></div>
  ${CONTAS.ativo() ? CONTAS.blocoPerfil() : ''}
  ${campo('nome', 'Nome')}${campo('missao', 'Frase ou missão', 'O que te move?')}
  <div id="pilPerfil">${pilaresPerfil()}</div>
  <div class="lbl">Dados pra dieta</div><div class="card">
   <div class="grid2">${campo('peso_kg', 'Peso (kg)', '', 'text', 'decimal')}<div><label class="f">Altura (cm)</label><input name="altura_cm" inputmode="decimal" placeholder="170" value="${e(altura)}"></div>
   ${campo('idade', 'Idade', '', 'text', 'numeric')}<div><label class="f">Sexo</label><select name="sexo"><option value="F" ${pf('sexo') !== 'M' ? 'selected' : ''}>Feminino</option><option value="M" ${pf('sexo') === 'M' ? 'selected' : ''}>Masculino</option></select></div></div>
   <label class="f">Atividade no dia a dia</label>${picks('nivel_atividade', niveis, (niveis.find(n => nivel.startsWith(n[0].split(' ')[0])) || niveis[1])[0])}
   <label class="f">O que você quer</label>${picks('objetivo_dieta', OBJ_DIETA.map(o => [o[0], o[1]]), d.obj[0])}</div>
  <div class="lbl">Seu objetivo, com suas palavras</div><div class="card">
   <label class="f" style="margin-top:0">Conta o que você quer, sua rotina e o que gosta de comer</label><textarea name="objetivo" placeholder="Ex.: quero emagrecer mas ganhar perna. Treino às 5h, almoço marmita.">${v('objetivo')}</textarea>
   ${campo('alergias', 'Alergias', 'Ex.: camarão, lactose…')}${campo('preferencias', 'Preferências alimentares', 'O que ama, o que não come…')}
   <div style="height:14px"></div><button type="button" class="btn ghost full" data-act="pedirDieta">Pedir dieta ao Claude</button></div>
  <div class="sum3" style="grid-template-columns:1fr 1fr;margin-top:14px"><div><span>🔒 Basal calculado</span><b id="dBasal"></b><span>o corpo parado (kcal)</span></div><div><span>🔒 Gasto do dia</span><b id="dGasto"></b><span>basal + atividade (kcal)</span></div></div>
  <p class="xs mut">Calculado na hora pela fórmula de Mifflin-St Jeor. Não dá pra editar.</p>
  <div class="lbl">Meta</div><div class="card">
   <div class="row"><span class="sp sm mut" id="dObj"></span><b id="dOrient"></b></div>
   <input type="hidden" name="meta_seguir" value="${d.seguir ? '1' : '0'}">
   <label class="row" style="margin-top:12px"><input type="checkbox" id="dSeguir" ${d.seguir ? 'checked' : ''}><span class="sp">Seguir orientação<br><span class="xs mut">A meta se atualiza sozinha.</span></span></label>
   <div id="dPropria">${campo('meta_kcal', 'Minha meta (kcal por dia)', '', 'text', 'numeric')}</div>
   <div class="row" style="margin-top:12px"><b class="sp">Sua meta</b><b id="dMeta" style="color:var(--acc);font-size:20px"></b></div></div>
  <div class="grid2">${campo('meta_proteina_g', 'Proteína (g)', '140-150')}${campo('meta_agua_l', 'Água por dia (L)', '3', 'text', 'decimal')}</div>
  <div style="height:14px"></div><button class="btn full" data-act="salvarPerfil">Salvar perfil</button></form>
  <div class="lbl">Peso</div><div class="card"><div class="row"><input id="pesoHoje" inputmode="decimal" placeholder="Peso de hoje (kg)"><button class="btn sm" data-act="pesoHoje">Registrar</button></div>
  ${ult.length ? `<div class="list" style="margin-top:8px">${ult.map(m => `<div class="li sm"><span class="sp mut">${dm(m.data)}/${String(m.data).slice(2, 4)}</span><b>${e(m.peso_kg)} kg</b></div>`).join('')}</div>` : ''}</div>` + blocoIcone() + blocoVisual();
}
function vAparencia() {
  const atual = cfg('paleta') || 'cronicas';
  const fundo = fundoApp();
  const meus = T('Fundos').filter(f => f.tipo === 'foto');
  const fb = f => f.valor === 'estrelas' ? '' : /^(#|linear)/.test(f.valor) ? `style="background:${e(f.valor)}"` : `data-img="${e(f.valor)}"`;
  return topo('Aparência', { voltar: true }) + `
  <div class="lbl">Cores</div><div class="pal">${Object.entries(PALETAS).map(([k, p]) => `<button class="${atual === k ? 'on' : ''}" data-act="paleta" data-v="${k}"><div class="sw">${p.slice(1).map(c => `<i style="background:${c}"></i>`).join('')}</div><b class="sm">${p[0]}</b></button>`).join('')}
   <button class="${atual === 'custom' ? 'on' : ''}" data-act="paleta" data-v="custom"><div class="sw"><i style="background:${e(cfg('cor_fundo') || '#0B0A0B')}"></i><i style="background:${e(cfg('cor_principal') || '#A3263A')}"></i><i style="background:${e(cfg('cor_destaque') || '#D9C3A0')}"></i></div><b class="sm">Minhas cores</b></button></div>
  ${atual === 'custom' ? `<div class="grid2" style="grid-template-columns:1fr 1fr 1fr;margin-top:10px">${[['cor_fundo', 'Fundo', '#0B0A0B'], ['cor_principal', 'Principal', '#A3263A'], ['cor_destaque', 'Destaque', '#D9C3A0']].map(([k, r, d]) => `<div><label class="f">${r}</label><input type="color" value="${e(cfg(k) || d)}" data-on="cor" data-f="${k}"></div>`).join('')}</div>` : ''}
  <p class="xs mut">Coisas que precisam se destacar (categorias, hábitos, projetos) continuam com cores vivas próprias.</p>
  ${['Mata', 'Chuva', 'Céu', 'Cidade'].map(g => `<div class="lbl">${g}</div><div class="fundos">${FOTOS.filter(f => f[2] === g).map(([id, n]) => `<button style="background-image:url(fundos/${id}.jpg)" class="${fundo === id ? 'on' : ''}" data-act="fundo" data-v="${id}"><span>${n}</span></button>`).join('')}</div>`).join('')}
  <div class="lbl">Suas fotos</div><div class="fundos">${meus.map(f => `<button ${fb(f)} class="${fundo === f.id ? 'on' : ''}" data-act="fundo" data-v="${e(f.id)}"><span>${e(f.nome)}</span></button>`).join('')}
   <label class="fundos-add" style="height:64px;border-radius:14px;border:2px dashed var(--line);display:grid;place-items:center;text-align:center;font-size:12px;color:var(--mut);cursor:pointer">＋<br>Foto da galeria<input type="file" accept="image/*" hidden data-on="novoFundo"></label></div>
  ${meus.length ? `<p class="xs mut">Pra apagar um fundo seu, segure o dedo nele.</p>` : ''}
  <div class="lbl">Brilho do fundo <span class="mut sm">${100 - (num(cfg('escurecer_fundo')) || 0)}%</span></div>
  <input type="range" min="20" max="100" value="${100 - (num(cfg('escurecer_fundo')) || 0)}" data-on="escurecer">
  <div class="row" style="gap:8px">${BRILHOS.map(([v, n]) => `<button class="btn sm sp ${100 - (num(cfg('escurecer_fundo')) || 0) === v ? '' : 'ghost'}" data-act="brilho" data-v="${v}">${n}</button>`).join('')}</div>
  <p class="xs mut">${CONTAS.ativo() ? 'As fotos que você sobe são embaralhadas junto com os seus dados.' : 'As fotos que você sobe ficam na pasta M.S › Fundos do seu Drive.'}</p>`;
}
function vConfig() {
  const c = conn();
  return topo('Configurações', { voltar: true }) + `
  <a class="card row" href="#/aparencia" style="display:flex"><span style="font-size:22px">🎨</span><div class="sp"><b>Aparência</b><div class="xs mut">Fundo e cores do app</div></div><span class="mut">›</span></a>
  <a class="card row" href="#/organizacao" style="display:flex"><span style="font-size:22px">🧭</span><div class="sp"><b>Organização</b><div class="xs mut">Atalhos da barra de baixo</div></div><span class="mut">›</span></a>
  <a class="card row" href="#/widgets" style="display:flex"><span style="font-size:22px">🧩</span><div class="sp"><b>Widgets</b><div class="xs mut">Seus números na tela inicial do celular</div></div><span class="mut">›</span></a>
  ${CONTAS.ativo() ? (window.MSApp ? '<div class="lbl">Avisos no celular</div><div class="card"><p class="sm mut" style="margin-top:0">Os pop-ups da rotina, as carinhas e as contas do dia.</p><button class="btn full" data-act="msWidgets">Ligar pop-ups e widgets</button></div>' : '') : blocoConexao()}
  <div class="lbl">Temas das frases</div><div class="card">${chipsTemas()}
   <p class="xs mut">Marque um tema, vários ou deixe em Todos. ${frasesAtivas().length} frases no sorteio · ${T('Frases').filter(f => B(f.favorita)).length} favoritas</p><button class="btn ghost full" data-act="novaFrase">+ Nova frase</button></div>
  <div style="height:16px"></div>`;
}
function vBackup() {
  const n = Object.values(DB.t).reduce((s, a) => s + a.length, 0);
  if (CONTAS.ativo()) return topo('Backup', { voltar: true }) + CONTAS.blocoImportar() + `<div class="card"><b>Cópia automática</b><p class="sm mut">A cada mudança, seus dados vão embaralhados pro servidor. Se trocar de celular, é só entrar na sua conta.</p></div>
  <div class="card"><b>Pro pendrive</b><p class="sm mut">Baixe um arquivo com tudo (${n} registros). Ele sai aberto, sem embaralhar: guarde bem.</p><button class="btn full" data-act="baixarBackup">Baixar backup (.json)</button></div>
  <div class="card"><b>Restaurar</b><p class="sm mut">Puxa um arquivo de backup (.json) pra esta conta. Pode ser o do Drive.</p>${window.MSApp && MSApp.abrirArquivo ? '<button class="btn ghost full" data-act="ctArquivo">Escolher arquivo</button>' : '<label class="btn ghost full">Escolher arquivo<input type="file" accept=".json,application/json" hidden data-on="restaurar"></label>'}</div>`;
  return topo('Backup', { voltar: true }) + `<div class="card"><b>Backup automático</b><p class="sm mut">Todo dia às 3h a planilha salva uma cópia na pasta M.S › Backups do seu Drive. Ficam os últimos 30 dias.</p></div>
  <div class="card"><b>Pro pendrive</b><p class="sm mut">Baixe um arquivo com tudo (${n} registros) e guarde no pendrive.</p><button class="btn full" data-act="baixarBackup">Baixar backup (.json)</button></div>
  <div class="card"><b>Restaurar</b><p class="sm mut">Puxa um backup de volta. O que estiver no arquivo é regravado na planilha.</p>
   <label class="btn ghost full">Escolher arquivo<input type="file" accept=".json,application/json" hidden data-on="restaurar"></label></div>`;
}
function vAjuda() {
  const it = [
    ['📴', 'Sem internet', 'Tudo funciona offline. As mudanças ficam na fila e sobem sozinhas quando a internet voltar.'],
    ['💬', 'Pelo Claude', 'Fale "marquei treino hoje" ou "gastei 30 no mercado" e o Claude grava na planilha. O app puxa na próxima sync.'],
    ['✅', 'Esqueci de marcar', 'Abra o hábito (toque no nome) e toque no dia no calendário.'],
    ['💳', 'Parcelado', 'No + escolha "Parcelado": as parcelas vão pros meses certos e somam no banco escolhido.'],
    ['🔁', 'Conta fixa', 'Escolha "Fixa": ela se lança sozinha (semanal, mensal, trimestral, semestral ou anual).'],
    ['🗑', 'Lixeira', 'Projeto excluído fica 30 dias na lixeira antes de sumir.'],
    ['📲', 'Instalar', 'No Chrome: menu ⋮ › "Adicionar à tela inicial". Vira app com ícone.'],
    ['🧩', 'Widgets', 'Em Widgets, baixe o app Melhor de Si Widgets, toque em Conectar e escolha os widgets dentro dele.'],
    ['📊', 'Análises', 'No menu ☰ › Categorias. Escolha dia, semana, mês, trimestre, semestre ou ano. Em Finanças, a linha mostra se gastou mais ou menos.'],
    ['🔔', 'Notificações', 'Em hábitos, projetos e metas: 1, 2, 3 ou quantos horários quiser por dia. Quem toca é o app, no celular.'],
    ['💀', 'Modo caveira', 'Em Evolução › Projetos sugeridos. Um mês de disciplina, com tarefas e reflexões.'],
    ['🧭', 'Barra de baixo', 'Em Configurações › Organização: de nenhum a 6 atalhos. Tudo continua no menu ☰.']
  ];
  if (CONTAS.ativo()) {
    it.splice(1, 1); // "Pelo Claude" precisa da planilha
    it.forEach(x => {
      if (x[1] === 'Instalar') x[2] = 'O app se atualiza no menu ☰ › Atualizar app.';
      if (x[1] === 'Widgets') x[2] = 'Em Widgets, toque em "Pôr widgets na tela inicial". Eles usam os dados deste mesmo app.';
    });
  }
  return topo('Ajuda', { voltar: true }) + `<div class="card list">${it.map(([i, t, d]) => `<div class="li" style="align-items:flex-start"><span style="font-size:22px">${i}</span><div><b>${t}</b><div class="sm mut">${d}</div></div></div>`).join('')}</div>`;
}

function vOrganizacao() {
  const b = barra(), meio = Math.ceil(b.length / 2);
  const seta = (id, n, off, txt, rot) => `<button class="ibtn" style="width:34px;height:34px;${off ? 'opacity:.3' : ''}" data-act="barraMover" data-id="${id}" data-n="${n}" ${off ? 'disabled' : ''} aria-label="${rot}">${txt}</button>`;
  const linha = (id, sub, setas) => {
    const [t, ic] = ATALHOS[id], on = b.includes(id), cheio = !on && b.length >= MAX_BARRA;
    return `<div class="li" style="${cheio ? 'opacity:.55' : ''}"><span class="bico">${ic}</span><div class="sp"><b>${t}</b>${sub ? `<div class="xs mut">${sub}</div>` : ''}</div>
    ${setas || ''}<button class="chip ${on ? 'on' : ''}" data-act="barraTog" data-id="${id}">${on ? (setas ? 'Tirar' : 'Na barra') : 'Colocar'}</button></div>`;
  };
  return topo('Organização', { voltar: true }) + `<p class="sm mut">Escolha até 6 atalhos pra barra de baixo (3 de cada lado), ou nenhum. O botão + do meio fica sempre e tudo continua no menu ☰.</p>
  <div class="lbl">Prévia da barra <span class="mut sm">${b.length} de ${MAX_BARRA}</span></div>${navBar('', true)}
  <div class="lbl">Sua barra, na ordem</div><div class="card list">${b.map((id, i) => linha(id, i < meio ? 'esquerda' : 'direita', seta(id, -1, i === 0, '↑', 'Subir') + seta(id, 1, i === b.length - 1, '↓', 'Descer'))).join('') || '<div class="li sm mut">Nenhum atalho na barra.</div>'}</div>
  ${ATALHOS_GRUPOS.map(([nome, dica, ids]) => `<div class="lbl">${nome} <span class="mut sm">${dica}</span></div><div class="card list">${ids.map(id => linha(id)).join('')}</div>`).join('')}
  <p class="xs mut">Salva sozinho. Vale no celular e no computador.</p>`;
}

/* ---------- widgets ---------- */
const contagens = () => { try { const l = JSON.parse(cfg('contagens') || '[]'); return Array.isArray(l) ? l : []; } catch (err) { return []; } };
const salvarContagens = l => setCfg('contagens', JSON.stringify(l));
const diasAte = ds => Math.round((parse(ds) - parse(today())) / 86400000);
const wVazio = t => `<div class="card wd"><div class="sm mut">${t}</div></div>`;
const WIDGETS = [
  ['frase', 'Frase do dia', '4×2', 'Uma frase dos temas que você escolher.'],
  ['gastos', 'Gastos do mês', '2×2', 'As despesas do mês num círculo, com as cores de Finanças.'],
  ['sonho', 'Meu sonho', '4×2', 'Quanto você já juntou na caixinha do seu sonho.', 'caixinha'],
  ['habitos', 'Hábitos de hoje', '4×4', 'A lista de hábitos do dia, com o check.'],
  ['seq', 'Sequência de hábitos', '4×2', 'Um quadradinho por dia que acende quando você cumpre o hábito. Hoje fica contornado.', 'habito'],
  ['contagem', 'Contagem regressiva', '2×2', 'Quantos dias faltam pra um evento, com o símbolo que você escolher no fim da barra.', 'contagem'],
  ['treino', 'Treino de hoje', '2×2', 'O treino do dia, com atalho direto pro Treinar agora.'],
  ['conta', 'Contas a pagar', '4×2', 'Lista do que falta pagar; cada cartão numa linha, com o check.'],
  ['agua', 'Água e refeições', '2×2', 'Quanto de água você já bebeu e quantas refeições do plano já fez.'],
  ['projeto', 'Projeto em foco', '4×2', 'Um projeto que você escolher, com a sequência e o check de hoje.', 'projeto']
];
function wGastos() {
  const m = today().slice(0, 7), S = lancs().filter(l => String(l.data).slice(0, 7) === m && l.tipo !== 'entrada');
  const tot = S.reduce((s, l) => s + num(l.valor), 0), pc = {};
  S.forEach(l => { const c = l.categoria || 'Outros'; pc[c] = (pc[c] || 0) + num(l.valor); });
  const cats = Object.entries(pc).sort((a, b) => b[1] - a[1]);
  return `<a class="wd wrosca" href="./#/financas" target="_blank">${roscaSvg(m, cats, tot, false)}</a>`;
}
function wSonho(id) {
  const cx = T('Fin_Caixinhas'), c = cx.find(x => x.id === id) || cx[0];
  if (!c) return wVazio('Crie uma caixinha em Finanças › Caixinhas.');
  const cor = c.cor || corDe(c.id), meta = num(c.meta_valor), g = num(c.guardado), p = meta ? Math.min(100, Math.round(g / meta * 100)) : 0;
  return `<a class="card wd sonho" href="./#/caixinhas" target="_blank" ${fundoAttr(c.id, cor)}><div class="row"><div class="tile" style="border-color:${e(cor)};background:#141213">${e(c.emoji || '💰')}</div>
  <div class="sp"><div class="wl">Meu sonho</div><b>${e(c.nome)}</b></div>${meta ? `<div class="wbig contorno">${p}%</div>` : ''}</div>
  ${meta ? `<div class="bar" style="margin-top:12px;background:rgba(0,0,0,.65)"><i style="width:${p}%;background:${e(barraCss(cor))}"></i></div>` : ''}<div class="xs" style="margin-top:6px">${brl(g)}${meta ? ' de ' + brl(meta) : ' guardados'}</div></a>`;
}
function wHabitos() {
  const hoje = today(), habs = habitosAtivos().filter(h => doDia(h, hoje) || feito(h.id, hoje)), nf = habs.filter(h => feito(h.id, hoje)).length;
  return `<div class="row" style="margin-bottom:8px"><b class="disp sp">Hábitos de hoje</b>${MODO ? '<span class="sync"></span>' : ''}</div>${prog(nf, habs.length, habs.filter(h => cinza(h.id, hoje)).length, habs.filter(h => naofiz(h.id, hoje)).length)}${habs.map(h => cardHabito(h, hoje)).join('') || '<div class="empty">Nada pra hoje.</div>'}`;
}
function wSeq(id) {
  const hs = habitosAtivos(), h = hs.find(x => x.id === id) || hs[0];
  if (!h) return wVazio('Crie um hábito em Evolução › Hábitos.');
  const c = h.cor || corDe(h.id), hoje = today(), s = sequencia(h), dias = [...Array(14)].map((_, i) => addDays(hoje, i - 13));
  return `<div class="card wd" style="--c:${e(c)}"><div class="row"><div class="sp"><div class="wl">Sequência</div><div class="row" style="gap:8px;align-items:baseline"><span class="wbig">${s}</span><span class="sm mut">${porSemana(h) ? (s === 1 ? 'semana seguida' : 'semanas seguidas') : (s === 1 ? 'dia seguido' : 'dias seguidos')}</span></div>
  <div class="sm">${e(h.emoji || '')} ${e(h.nome)}</div></div><button class="ck ${feito(h.id, hoje) ? 'on' : ''}" data-act="hab" data-id="${e(h.id)}" data-d="${hoje}" aria-label="Marcar">✓</button></div>
  <div class="sqs">${dias.map(d => `<i class="${feito(h.id, d) ? 'f' : ''} ${d === hoje ? 't' : ''}"></i>`).join('')}</div></div>`;
}
function wContagemHtml(ev) {
  if (!ev || !ev.data) return `<div class="card wd"><div class="wl">Faltam</div><div class="wbig">–</div><div class="row" style="margin-top:10px;gap:8px"><div class="bar sp"><i style="width:0"></i></div><span style="font-size:20px;opacity:.55">${e((ev && ev.sim) || '⭐')}</span></div><div class="sm" style="margin-top:6px">${e((ev && ev.nome) || 'Escolha um evento')}</div></div>`;
  const n = diasAte(ev.data), cri = ev.criado || today();
  const tot = Math.max(1, Math.round((parse(ev.data) - parse(cri)) / 86400000));
  const p = n <= 0 ? 100 : Math.max(3, Math.min(100, Math.round((tot - n) / tot * 100)));
  return `<div class="card wd"><div class="wl">${n > 0 ? 'Faltam' : n === 0 ? 'É hoje!' : 'Já foi'}</div>
  <div class="row" style="gap:8px;align-items:baseline">${n > 0 ? `<span class="wbig">${n}</span><span class="sm mut">${n === 1 ? 'dia' : 'dias'}</span>` : `<span class="wbig">${n === 0 ? '🎉' : '✓'}</span>`}</div>
  <div class="row" style="margin-top:10px;gap:8px"><div class="bar sp"><i style="width:${p}%;background:var(--acc)"></i></div><span style="font-size:20px;${n === 0 ? '' : 'opacity:.6'}">${e(ev.sim || '⭐')}</span></div>
  <div class="sm" style="margin-top:6px">${e(ev.nome || 'Nome do evento')} <span class="xs mut">· ${dm(ev.data)}</span></div></div>`;
}
const wContagem = id => { const l = contagens(); return wContagemHtml(l.find(x => x.id === id) || l[0]); };
function wTreino() {
  const hoje = today(), t = treinoDoDia(hoje);
  if (!t) return `<div class="card wd"><div class="wl">Treino de hoje</div><b style="font-size:18px">Descanso 😌</b><div class="xs mut">Nenhum treino pra hoje.</div></div>`;
  const n = exercicios(t.id).length, ok = T('Treino_Registro').some(r => r.data === hoje && r.treino_id === t.id);
  return `<div class="card wd" style="border-left:4px solid ${e(t.cor || '#FF4D5E')}"><div class="wl">Treino de hoje</div><b style="font-size:18px">${e(t.nome)}</b>
  <div class="xs mut">${e(DOWL[t.dia_semana] || '')}${t.duracao_min ? ' · ' + e(t.duracao_min) + ' min' : ''}${n ? ' · ' + n + ' exercícios' : ''}</div>
  <div style="margin-top:10px">${ok ? '<span class="chip on">Feito ✓</span>' : `<a class="btn sm" href="./#/treinar/${e(t.id)}" target="_blank">Treinar agora</a>`}</div></div>`;
}
function wConta() {
  return `<div class="card wd"><div class="wl">Contas a pagar</div><div class="list rolavel">${contasAPagar().map(linhaConta).join('') || '<div class="sm mut">Tudo pago 🙌</div>'}</div></div>`;
}
function wAgua() {
  const hoje = today(), reg = id => acha('Refeicoes_Registro', hoje + '|' + id);
  const agua = num((reg('agua') || {}).quantidade_l), meta = num(pf('meta_agua_l')) || 3;
  const plano = T('Refeicoes_Plano').filter(r => B(r.ativo) || r.ativo === ''), fz = plano.filter(r => reg(r.id) && B(reg(r.id).feito)).length;
  const f = n => n.toLocaleString('pt-BR');
  return `<div class="card wd"><div class="wl">Hoje</div>
  <div class="row" style="margin-top:6px"><b class="sp">Água 💧</b><span class="sm">${f(agua)} de ${f(meta)} L</span></div><div class="bar agua" style="margin:6px 0 10px"><i style="width:${Math.min(100, Math.round(agua / meta * 100))}%"></i></div>
  <div class="row"><b class="sp">Refeições 🍽</b><span class="sm">${fz} de ${plano.length}</span></div><div class="bar" style="margin:6px 0 10px"><i style="width:${plano.length ? Math.round(fz / plano.length * 100) : 0}%;background:#FFB703"></i></div>
  <button class="btn sm ghost full" data-act="agua" data-n="0.25">+ 1 copo d'água</button></div>`;
}
function wProjeto(id) {
  const ps = projetosVivos(), p = ps.find(x => x.id === id) || ps.find(x => x.modelo === 'desafio') || ps[0];
  if (!p) return wVazio('Crie um projeto em Evolução.');
  const c = p.cor || corDe(p.id), hoje = today();
  const chk = ds => { const r = acha('Projetos_Checks', ds + '|' + p.id + '|dia'); return !!(r && B(r.feito)); };
  let seq = 0; { let d = chk(hoje) ? hoje : addDays(hoje, -1); while (chk(d) && seq < 2000) { seq++; d = addDays(d, -1); } }
  const mes = hoje.slice(0, 7), nd = +hoje.slice(8), fz = [...Array(nd)].filter((_, i) => chk(mes + '-' + pad(i + 1))).length;
  const diario = p.modelo === 'desafio' && (meuCaveira() || {}).id !== p.id; // o Modo caveira não tem check de dia
  const tipos = tiposComCheck(p), its = T('Projetos_Itens').filter(i => i.projeto_id === p.id && !B(i.feito) && tipos.includes(i.tipo)).slice(0, 3);
  return `<div class="card wd" style="--c:${e(c)}"><div class="row">${tileProjeto(p, 40)}<div class="sp" style="min-width:0"><div class="wl">Projeto em foco</div><b>${e(p.nome)}</b>
  <div class="xs mut">${diario ? `${seq} ${seq === 1 ? 'dia seguido' : 'dias seguidos'} · ${fz} de ${nd} dias cumpridos` : e(p.descricao || STATUS[statusDe(p)])}</div></div>
  ${diario ? `<button class="ck ${chk(hoje) ? 'on' : ''}" data-act="projCheck" data-id="${e(p.id)}" data-d="${hoje}" aria-label="Check de hoje">✓</button>` : ''}</div>
  ${its.length ? `<div class="chips" style="margin-top:10px">${its.map(i => `<span class="chip">${e(i.titulo)}</span>`).join('')}</div>` : ''}</div>`;
}
function widget(w, id) {
  const f = { frase: () => cardFrase(fraseDoDia(), true), gastos: wGastos, sonho: wSonho, habitos: wHabitos, seq: wSeq, contagem: wContagem, treino: wTreino, conta: wConta, agua: wAgua, projeto: wProjeto }[w];
  return f ? f(id) : wHabitos();
}
function seletor(w, tipo, id) {
  if (!tipo) return '';
  if (tipo === 'contagem') {
    const l = contagens();
    return `<div class="row" style="gap:8px">${l.length ? `<select class="sp" data-on="cfgR" data-f="w_contagem">${l.map(x => `<option value="${e(x.id)}" ${x.id === id ? 'selected' : ''}>${e(x.sim)} ${e(x.nome)} · ${dm(x.data)}</option>`).join('')}</select>` : ''}<a class="btn sm ${l.length ? 'ghost' : 'full'}" href="#/contagem">${l.length ? '+ Evento' : 'Escolher evento'}</a></div>`;
  }
  const ops = tipo === 'habito' ? habitosAtivos().map(h => [h.id, (h.emoji || '') + ' ' + h.nome]) : tipo === 'caixinha' ? T('Fin_Caixinhas').map(c => [c.id, (c.emoji || '💰') + ' ' + c.nome]) : projetosVivos().map(p => [p.id, (p.emoji || '') + ' ' + p.nome]);
  if (ops.length < 2) return '';
  return `<select data-on="cfgR" data-f="w_${w}">${ops.map(([v, t]) => `<option value="${e(v)}" ${v === id ? 'selected' : ''}>${e(t)}</option>`).join('')}</select>`;
}
const APK_URL = 'https://github.com/marianacaradesouza-dev/Melhor-de-si-widgets/releases/latest/download/MelhorDeSi-Widgets.apk';
const NATIVOS = ['frase', 'gastos', 'sonho', 'habitos', 'seq', 'contagem', 'treino', 'conta', 'agua', 'projeto'];
function vWidgets() {
  const c = conn(), base = location.origin + location.pathname;
  const link = (w, id) => `${base}?w=${w}${id ? '&id=' + encodeURIComponent(id) : ''}#u=${encodeURIComponent(c.url || '')}&k=${encodeURIComponent(c.k || '')}`;
  const conectar = `intent://conectar?u=${encodeURIComponent(c.url || '')}&k=${encodeURIComponent(c.k || '')}#Intent;scheme=melhordesi;package=br.ms.melhordesi.widgets;S.browser_fallback_url=${encodeURIComponent(APK_URL)};end`;
  return topo('Widgets', { voltar: true }) + `<p class="sm mut" style="margin-top:0">Seus números na tela inicial do celular, sem abrir o app.</p>
  ${CONTAS.ativo() ? `<div class="card">${window.MSApp ? '<button class="btn full" data-act="msWidgets">Pôr widgets na tela inicial</button><p class="xs mut" style="margin:10px 0 0">Lá também ficam os pop-ups.</p>' : '<p class="sm mut" style="margin:0">Os widgets funcionam no app de Android.</p>'}${botaoManual('configurar', 'Manual - como configurar widgets')}</div>` : `<div class="card"><b>App de widgets</b><ol class="sm" style="padding-left:18px;margin:8px 0 14px;line-height:1.7;color:var(--mut)">
  <li>Baixe e instale o <b style="color:var(--tx)">Melhor de Si Widgets</b> (só uma vez)</li><li>Toque em <b style="color:var(--tx)">Conectar</b> aqui embaixo</li><li>No app, toque no widget que quiser pra pôr na tela</li></ol>
  <div class="row" style="gap:8px"><a class="btn ghost sp" href="${APK_URL}">Baixar app</a>${c.url ? `<a class="btn sp" href="${e(conectar)}">Conectar</a>` : ''}</div>
  ${c.url ? '' : '<p class="xs mut" style="margin:10px 0 0">Conecte a planilha em Configurações primeiro.</p>'}
  ${c.url ? '<button class="btn ghost full" style="margin-top:8px" data-act="copiarChave">Copiar chave</button>' : ''}
  <p class="xs mut" style="margin:10px 0 0">Se Conectar não abrir, copie a chave e cole no app de widgets. Ela dá acesso aos seus dados: não mande pra ninguém.</p>${botaoManual('configurar', 'Manual - como configurar widgets')}</div>`}
  <div class="lbl">Demonstrações de widgets</div>
  ${WIDGETS.map(([w, nome, tam, desc, tipo]) => {
    const id = tipo ? String(cfg('w_' + w) || '') : '';
    return `<div class="lbl">${nome} <span class="mut sm">${tam}</span></div><div class="wprev">${widget(w, id)}</div>
    ${w === 'frase' ? `<div class="card"><div class="wl" style="margin-bottom:8px">Temas das frases</div>${chipsTemas()}<p class="xs mut" style="margin-bottom:0">Marque um tema, vários ou deixe em Todos. Vale na hora.</p></div>` : ''}
    ${seletor(w, tipo, id)}<p class="xs mut" style="margin:8px 2px">${desc}</p>
    ${NATIVOS.includes(w) ? '' : '<p class="xs" style="margin:0 2px 6px;color:var(--acc)">Em breve no app de widgets.</p>'}`;
  }).join('')}
  <div style="height:16px"></div>`;
}
function vContagem() {
  const hoje = today(), vistos = new Set(), ag = [];
  (DB.agenda || []).filter(a => a.dia > hoje).forEach(a => { const k = a.titulo + '|' + a.dia; if (!vistos.has(k)) { vistos.add(k); ag.push(a); } });
  const tab = ST.ctTab, s = ST.ctSel || {}, l = contagens();
  return topo('Contagem regressiva', { voltar: true }) + `
  <div class="tabs"><a href="#" data-act="ctTab" data-v="agenda" class="${tab === 'agenda' ? 'on' : ''}">Do Google Agenda</a><a href="#" data-act="ctTab" data-v="novo" class="${tab === 'novo' ? 'on' : ''}">Criar evento</a></div>
  ${tab === 'agenda' ? `<div class="lbl">Próximos eventos</div>${ag.length ? `<div class="card list">${ag.slice(0, 40).map(a => {
    const on = s.nome === a.titulo && s.data === a.dia, n = diasAte(a.dia);
    return `<button class="li" style="width:100%;text-align:left" data-act="ctPick" data-n="${e(a.titulo)}" data-d="${a.dia}"><span class="ck ${on ? 'on' : ''}" style="--c:var(--acc);width:26px;height:26px;font-size:12px;flex:none">✓</span><div class="sp"><b>${e(a.titulo)}</b><div class="xs mut">${dataLonga(a.dia)} · faltam ${n} ${n === 1 ? 'dia' : 'dias'}</div></div></button>`;
  }).join('')}</div>` : vazio('Nenhum evento nos próximos meses no seu Google Agenda. Crie um na aba ao lado.')}`
    : `<label class="f">Nome do evento</label><input id="ctNome" value="${e(s.nome || '')}" placeholder="Ex.: Prova de matemática" data-on="ctCampo">
  <label class="f">Data</label><input id="ctData" type="date" min="${hoje}" value="${e(s.data || '')}" data-on="ctCampo">`}
  <div class="lbl">Símbolo no fim da barra</div><div class="emo">${SIMBOLOS.map(([ch, n]) => `<button class="${ST.ctSim === ch ? 'on' : ''}" data-act="ctSim" data-v="${ch}" title="${n}">${ch}</button>`).join('')}</div>
  <div class="lbl">Prévia do widget</div><div id="ctPrev" class="wprev">${wContagemHtml({ nome: s.nome, data: s.data, sim: ST.ctSim, criado: hoje })}</div>
  <p class="xs mut">A barra enche conforme o dia chega. No dia, aparece "É hoje!".</p>
  <button class="btn full" data-act="ctSalvar">Salvar e usar no widget</button>
  ${l.length ? `<div class="lbl">Minhas contagens</div><div class="card list">${l.map(x => `<div class="li"><span style="font-size:22px">${e(x.sim)}</span><div class="sp"><b>${e(x.nome)}</b><div class="xs mut">${dm(x.data)} · ${diasAte(x.data) >= 0 ? 'faltam ' + diasAte(x.data) + ' dias' : 'já foi'}</div></div><button class="ibtn" style="width:34px;height:34px;color:#FF8A95" data-act="ctTirar" data-id="${e(x.id)}" aria-label="Tirar">×</button></div>`).join('')}</div>` : ''}
  <div style="height:16px"></div>`;
}

/* ---------- gaveta, folhas ---------- */
/* Menu em roda: os itens acompanham um arco que sobe e desce; o do meio fica na cor do tema */
function abrirMenu() {
  const nome = pf('nome') || 'Seu nome', nPed = CONTAS.ehDev() ? pedidos().filter(p => !p.ok).length : 0;
  const itens = [];
  const it = (h, i, t, s = '', extra = '') => itens.push({ h: '#/' + h, i, t, s, extra });
  ['inicio', 'saude', 'evolucao', 'estudos', 'financas', 'analises'].forEach(k => it(ATALHOS[k][2], ATALHOS[k][1], ATALHOS[k][0]));
  if (CONTAS.ativo() && CONTAS.resumoPagamento()) it('pagamento', IC.cart, 'Pagamento', CONTAS.resumoPagamento());
  it('perfil', ATALHOS.perfil[1], 'Perfil');
  it('config', svgP('M4 7h10M18 7h2M4 17h4M12 17h8M16 5v4M10 15v4'), 'Configurações');
  it('widgets', ATALHOS.widgets[1], 'Widgets');
  it('aparelhos', ATALHOS.aparelhos[1], 'Conectar aparelhos');
  it('backup', svgP('M12 4v11M7 10l5 5 5-5M5 20h14'), 'Backup');
  it('ajuda', svgP('M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.7M12 17.5v.01M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0'), 'Ajuda');
  if (CONTAS.ativo() && !CONTAS.ehDev()) itens.push({ h: CONTAS.linkSuporte(), i: svgP('M3 6h18v12H3zM3 7l9 6 9-6'), t: 'Falar com o suporte' });
  if (window.MSApp && MSApp.atualizar) itens.push({ h: '#', i: svgP('M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7'), t: 'Atualizar app', s: 'Versão ' + MSApp.versao(), extra: 'data-act="atualizarApp"' });
  if (CONTAS.ehDev()) {
    it('pedidos', svgLamparina, 'Pedidos', nPed ? plural(nPed, 'curso pendente', 'cursos pendentes') : '');
    if (CONTAS.ativo()) {
      it('liberacoes', svgP('M4 7h9M17 7h3M4 17h3M11 17h9M15 7m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0M9 17m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0'), 'Liberações');
      it('usuarios', svgP('M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M2 21c0-4 3-6 7-6s7 2 7 6M16 3.5a4 4 0 0 1 0 7.5M18 15.5c2.5.5 4 2.5 4 5.5'), 'Usuários');
    }
  }
  const painel = camada(`<div class="drawer mr"><div class="mr-topo"><b>Menu</b><small>${e(nome)}</small></div>
    <button type="button" class="mr-x" data-act="fechar" aria-label="Fechar menu">✕</button>
    <i class="mr-arco"></i><i class="mr-marca"></i>
    <div class="mr-lista">${itens.map(x => `<a class="it" href="${e(x.h)}" ${x.extra || ''}><div><b>${e(x.t)}</b>${x.s ? `<small>${e(x.s)}</small>` : ''}</div><span>${x.i}</span></a>`).join('')}</div>
    <button type="button" class="btn mr-abrir" data-act="rodaAbrir">Abrir</button></div>`, '.drawer');
  rodaLigar(painel, itens);
}
function rodaLigar(painel, itens) {
  const lista = painel.querySelector('.mr-lista'), els = [...lista.children], arco = painel.querySelector('.mr-arco'), marca = painel.querySelector('.mr-marca');
  const R = 380;
  const girar = () => {
    const alto = lista.clientHeight, meio = lista.scrollTop + alto / 2;
    let perto = null, menor = Infinity;
    els.forEach(el => {
      const dy = el.offsetTop + el.offsetHeight / 2 - meio, y = Math.min(Math.abs(dy), R * .9);
      // quanto mais longe do meio, mais pra direita, acompanhando o arco
      el.style.transform = `translateX(${(R - Math.sqrt(R * R - y * y)).toFixed(1)}px)`;
      el.style.opacity = Math.max(.18, 1 - Math.abs(dy) / (alto / 2) * .75).toFixed(2);
      if (Math.abs(dy) < menor) { menor = Math.abs(dy); perto = el; }
    });
    els.forEach(el => el.classList.toggle('meio', el === perto));
  };
  const centro = lista.offsetTop + lista.clientHeight / 2, x = painel.clientWidth - 62;
  Object.assign(arco.style, { width: 2 * R + 'px', height: 2 * R + 'px', left: x + 'px', top: centro - R + 'px' });
  Object.assign(marca.style, { left: x - 10 + 'px', top: centro - 4 + 'px' });
  lista.style.setProperty('--folga', Math.max(0, lista.clientHeight / 2 - 37) + 'px');
  // abre já parado na página em que ela está
  const aqui = location.hash.replace(/^#\/?/, '').split('/')[0] || 'inicio';
  const k = Math.max(0, itens.findIndex(x => x.h === '#/' + aqui || x.h.startsWith('#/' + aqui + '/')));
  lista.scrollTop = k * 74;
  lista.addEventListener('scroll', girar, { passive: true });
  girar();
  // só o item do meio abre: tocar em qualquer lugar (menos no ✕) vai pra página dele; pra escolher outro, arrasta.
  // Teclado e .click() do código (detail 0) seguem direto.
  painel.addEventListener('click', ev => {
    const sel = lista.querySelector('.it.meio');
    if (!sel || !ev.detail || ev.target.closest('.mr-x') || ev.target.closest('.it') === sel) return;
    ev.preventDefault(); ev.stopPropagation(); sel.click();
  }, true);
}
function camada(html, sel) {
  fecharTudo();
  const ov = document.createElement('div'); ov.className = 'ov'; ov.dataset.act = 'fechar';
  const box = document.createElement('div'); box.innerHTML = html;
  const painel = box.firstElementChild;
  document.body.append(ov, painel);
  requestAnimationFrame(() => { ov.classList.add('show'); painel.classList.add('show'); });
  hidratar();
  return painel;
}
function folha(html) { return camada(`<div class="sheet"><div class="grab"></div>${html}</div>`); }
function fecharTudo() {
  $$('.ov,.drawer,.sheet').forEach(el => el.remove());
  if (renderPendente) { renderPendente = false; render(); }
}
const picks = (nome, opts, atual, extra = '') => `<input type="hidden" name="${nome}" value="${e(atual ?? '')}"><div class="chips" data-grupo="${nome}">${opts.map(([v, t, cor]) => `<button type="button" class="chip ${String(atual) === String(v) ? 'on' : ''}" data-act="pick" data-n="${nome}" data-v="${e(v)}" ${extra}>${cor ? `<i style="background:${e(cor)}"></i>` : ''}${t}</button>`).join('')}</div>`;
const corPicks = (atual) => `<input type="hidden" name="cor" value="${e(atual)}"><div class="chips" data-grupo="cor">${VIVID.map(c => `<button type="button" class="swatch ${atual === c ? 'on' : ''}" style="background:${c}" data-act="pick" data-n="cor" data-v="${c}"></button>`).join('')}</div>`;
const emojiPicks = (atual) => `<input type="hidden" name="emoji" value="${e(atual)}"><div class="emo" data-grupo="emoji">${EMOJIS.map(x => `<button type="button" class="${atual === x ? 'on' : ''}" data-act="pick" data-n="emoji" data-v="${x}">${x}</button>`).join('')}</div>`;
const FUNDOS = [['', 'Padrão'], ...FOTOS];
const fundoPicks = (atual, cor) => (ACT._fundo = null) || `<input type="hidden" name="fundo" value="${e(atual)}"><div class="fundos" data-grupo="fundo">${FUNDOS.map(([v, n]) => `<button type="button" class="${atual === v ? 'on' : ''}" data-act="pick" data-n="fundo" data-v="${v}" style="background-image:${v ? `url(fundos/${v}.jpg)` : `linear-gradient(90deg,#141213 10%,${e(cor)})`}"><b>${n}</b></button>`).join('')}${CONTAS.ativo() ? '' : `<label class="minha ${atual === 'foto' ? 'on' : ''}"><b>📷 Minha foto</b><input type="file" accept="image/*" hidden data-on="fundoFoto"></label>`}</div>`;
// fundo de uma meta: a foto escolhida, um tema ou o degradê da cor
const fundoAttr = (id, cor) => {
  const t = String(cfg('fundo|' + id) || ''), foto = t === 'foto' && pf('fundo_foto|' + id);
  return foto ? `data-foto-fundo="${e(foto)}" style="background-color:#141213"` : `style="background-image:${e(fundoCss(t, cor))}"`;
};
function salvarFundo(id, fundo) {
  if (fundo === 'foto' && ACT._fundo) putImg('Perfil', { campo: 'fundo_foto|' + id, valor: '' }, 'valor', ACT._fundo);
  ACT._fundo = null;
  if ((fundo || '') !== String(cfg('fundo|' + id) || '')) setCfg('fundo|' + id, fundo || '');
}
const fundoCss = (tema, cor) => FUNDOS.some(f => f[0] && f[0] === tema)
  ? `linear-gradient(90deg,rgba(20,18,19,.95) 10%,rgba(20,18,19,.72) 45%,rgba(20,18,19,0) 85%),url(fundos/${tema}.jpg)`
  : `linear-gradient(90deg,#141213 12%,color-mix(in srgb,${cor} 45%,#141213) 55%,${cor})`;
const barraCss = cor => `linear-gradient(90deg,color-mix(in srgb,${cor} 55%,#000),color-mix(in srgb,${cor} 85%,#fff))`;
function pintaDieta() {
  const f = $('#fPerfil'); if (!f) return;
  const c = f.querySelector('#dSeguir'); f.querySelector('[name=meta_seguir]').value = c.checked ? '1' : '0';
  const d = calcDieta(k => (f.querySelector(`[name="${k}"]`) || {}).value);
  const kc = n => n ? '≈ ' + n.toLocaleString('pt-BR') : '–';
  f.querySelector('#dBasal').textContent = kc(d.basal);
  f.querySelector('#dGasto').textContent = kc(d.gasto);
  f.querySelector('#dObj').textContent = 'Orientação pra ' + d.obj[3];
  f.querySelector('#dOrient').textContent = d.orient ? kc(d.orient) + ' kcal' : '–';
  f.querySelector('#dMeta').textContent = d.meta ? (d.seguir ? kc(d.meta) : d.meta.toLocaleString('pt-BR')) + ' kcal' : '–';
  f.querySelector('#dPropria').style.display = d.seguir ? 'none' : '';
}
['input', 'change', 'click'].forEach(t => document.addEventListener(t, ev => { if (ev.target.closest && ev.target.closest('#fPerfil')) setTimeout(pintaDieta); }));
const formDados = () => Object.fromEntries(new FormData($('.sheet form') || $('#fPerfil')));
function mostrarSe(nome, valor) { $$(`[data-se="${nome}"]`).forEach(el => { el.style.display = el.dataset.v.split(',').includes(valor) ? '' : 'none'; }); }

function folhaHabito(h) {
  h = h || { cor: VIVID[T('Habitos').length % 8], emoji: '✨', frequencia: 'todo_dia' };
  const dias = String(h.dias_semana || 'seg,ter,qua,qui,sex').split(',').map(s => s.trim());
  folha(`<h2>${h.id ? 'Editar hábito' : 'Novo hábito'}</h2><form onsubmit="return false">
  <label class="f">Nome</label><input name="nome" value="${e(h.nome || '')}" placeholder="Ex.: Ler 10 páginas" required>
  <label class="f">Ícone</label>${emojiPicks(h.emoji)}
  <label class="f">Cor</label>${corPicks(h.cor)}
  <label class="f">Frequência</label>${picks('frequencia', [['todo_dia', 'Todo dia'], ['semana', 'Dias da semana'], ['vezes', 'X vezes por semana']], h.frequencia || 'todo_dia')}
  <div data-se="frequencia" data-v="semana" style="${h.frequencia === 'semana' ? '' : 'display:none'};margin-top:10px"><div class="dsel">${DOW.map(d => `<button type="button" class="${dias.includes(d) ? 'on' : ''}" data-act="tog" data-dia="${d}">${DOWL[d][0]}</button>`).join('')}</div></div>
  <div data-se="frequencia" data-v="vezes" style="${h.frequencia === 'vezes' ? '' : 'display:none'}"><label class="f">Quantas vezes</label><input name="vezes" inputmode="numeric" value="${e(Math.round(num(h.vezes)) || 3)}"></div>
  <label class="f">Quando você faz</label>${picks('periodo', HAB_PERIODOS, h.periodo || (h.id ? '' : 'm'))}
  <label class="f">Horário (opcional)</label><input name="horario" type="time" value="${e(h.horario || '')}">
  <p class="xs mut" style="margin:6px 0 0">O hábito aparece na aba Rotina, nesse período.</p>
  ${meuCaveira() && pilaresOn() ? `<label class="f">Pilar (Modo caveira)</label>${picks('pilar', pilarChips(), h.pilar || '')}` : ''}
  ${campoHorarios(h.lembrete)}
  <div style="height:16px"></div><button class="btn full" data-act="salvarHabito" data-id="${e(h.id || '')}">${h.id ? 'Salvar' : 'Criar hábito'}</button></form>`);
}
function folhaLanc(rep) {
  const hoje = today();
  folha(`<h2>${rep === 'fixa' ? 'Nova conta fixa' : 'Novo lançamento'}</h2><form onsubmit="return false">
  <input type="hidden" name="tipo" value="saida"><div class="seg" data-grupo="tipo" style="margin-top:8px"><button type="button" class="on" data-act="pick" data-n="tipo" data-v="saida">Gasto</button><button type="button" data-act="pick" data-n="tipo" data-v="entrada">Entrada</button></div>
  <div class="grid2"><div><label class="f">Valor (R$)</label>${campoValor('')}</div><div><label class="f">Data</label><input name="data" type="date" value="${hoje}"></div></div>
  <label class="f">Descrição</label><input name="descricao" placeholder="Ex.: Mercado">
  <label class="f">Categoria</label><input type="hidden" name="categoria"><input type="hidden" name="sub"><button type="button" class="catsel" data-act="catAbrir">${catRotulo('')}</button>
  <label class="f">Banco</label>${picks('cartao', bancos(), '')}
  <label class="f">Repetir</label>${picks('rep', [['uma', 'Só uma vez'], ['parcelado', 'Parcelado'], ['fixa', 'Fixa (repete)']], rep || 'uma')}
  <div data-se="rep" data-v="parcelado,fixa" style="${rep === 'fixa' ? '' : 'display:none'}">
   <p class="xs mut">Defina a frequência e quantas vezes se repete</p><div class="rec-res"></div>
   <div class="rodas"><div><b>Recorrência</b>${roda('frequencia', FREQS, 'mensal')}</div>
    <div data-se="rep" data-v="parcelado" style="display:none"><b>Parcelas</b>${roda('parcelas', NUMS, 2)}</div>
    <div data-se="rep" data-v="fixa" style="${rep === 'fixa' ? '' : 'display:none'}"><b>Recorrências</b>${roda('vezes', [['', 'Sempre'], ...NUMS], '')}</div></div>
   <p class="xs mut" data-se="rep" data-v="parcelado" style="display:none">O valor lá em cima é o total da compra.</p></div>
  <div style="height:16px"></div><button class="btn full" data-act="salvarLanc">Salvar</button></form>`);
  posRodas();
}
const NUMS = Array.from({ length: 71 }, (_, i) => [i + 2, i + 2]);
const roda = (nome, opts, atual) => `<div class="rwrap"><input type="hidden" name="${nome}" value="${atual}"><div class="roda">${opts.map(([v, t]) => `<button type="button" data-act="rodaVai" data-v="${v}" class="${String(v) === String(atual) ? 'on' : ''}">${t}</button>`).join('')}</div></div>`;
function marcaRoda(el, i) {
  [...el.children].forEach((b, k) => b.classList.toggle('on', k === i));
  el.previousElementSibling.value = el.children[i].dataset.v;
  resumoRec(el.closest('form'));
}
function posRodas() {
  $$('.sheet .roda').forEach(el => { if (el.offsetParent) el.scrollTop = Math.max(0, [...el.children].findIndex(b => b.classList.contains('on'))) * 40; });
  const form = $('.sheet .rec-res'); if (form) resumoRec(form.closest('form'));
}
function resumoRec(form) {
  const res = form && form.querySelector('.rec-res'); if (!res) return;
  const v = n => (form.querySelector(`[name="${n}"]`) || {}).value;
  const freq = v('frequencia'), nome = (FREQS.find(x => x[0] === freq) || FREQS[2])[2], total = calcular(v('valor'));
  const vezes = n => `${n} ${freq === 'mensal' ? 'meses' : 'vezes'}`;
  res.textContent = '↻ ' + nome + ' · ' + (v('rep') === 'parcelado'
    ? `${v('parcelas')}x${total ? ' de ' + brl(Math.floor(total * 100 / num(v('parcelas'))) / 100) : ''}`
    : v('vezes') ? vezes(v('vezes')) : 'sem fim');
}
document.addEventListener('scroll', ev => {
  const el = ev.target; if (!el.classList || !el.classList.contains('roda')) return;
  marcaRoda(el, Math.max(0, Math.min(el.children.length - 1, Math.round(el.scrollTop / 40))));
}, true);
document.addEventListener('input', ev => { if (ev.target.name === 'valor' && ev.target.form) resumoRec(ev.target.form); });
// no hábito, o horário escolhe o período sozinho
['input', 'change'].forEach(t => document.addEventListener(t, ev => {
  const f = ev.target.name === 'horario' && ev.target.value && ev.target.form;
  const b = f && f.querySelector(`[data-grupo="periodo"] [data-v="${periodoDe(ev.target.value)}"]`);
  if (b) b.click();
}));
// pop-up do dia de revisão no Modo caveira: uma vez por dia, ao abrir o projeto
function popRevisao() {
  setCfg('rev_visto|' + today(), '1');
  folha(`<div style="text-align:center;padding:6px 6px 2px">
  <div style="font-size:56px;line-height:1">💀</div>
  <h2 style="margin:14px 0 8px">Sua primeira reunião está chegando.</h2>
  <p class="mut" style="line-height:1.5;margin:0 0 16px">Se prepare — ali vamos conversar sobre quem você realmente é.</p>
  <button class="btn full" data-act="fechar">Entendi</button></div>`);
}
function folhaProjeto(p, tipo) {
  if ((p ? p.tipo : tipo) === 'meta') return folhaMeta(p);
  const novo = !p;
  p = p || { cor: VIVID[projetosVivos().length % 8], emoji: tipo === 'meta' ? '🎯' : '🔥', icone: 'emoji', modelo: 'desafio', status: 'ativo', tipo: tipo === 'meta' ? 'meta' : 'projeto' };
  const ehMeta = (p.tipo || 'projeto') === 'meta';
  folha(`<h2>${novo ? (ehMeta ? 'Nova meta' : 'Novo projeto') : (ehMeta ? 'Editar meta' : 'Editar projeto')}</h2><form onsubmit="return false">
  <input type="hidden" name="tipo" value="${ehMeta ? 'meta' : 'projeto'}">
  <label class="f">Nome</label><input name="nome" value="${e(p.nome || '')}" required>
  <label class="f">Descrição</label><input name="descricao" value="${e(p.descricao || '')}" placeholder="${ehMeta ? 'Uma linha sobre ela' : 'Uma linha sobre ele'}">
  <label class="f">Ícone</label>${picks('icone', [['letra', 'Letra'], ['emoji', 'Emoji'], ['capa', 'Capa']], p.icone || 'emoji')}
  <div data-se="icone" data-v="emoji" style="${(p.icone || 'emoji') === 'emoji' ? '' : 'display:none'};margin-top:10px">${emojiPicks(p.emoji)}</div>
  <div style="margin-top:10px"><label class="btn ghost full">🖼 ${p.capa_url ? 'Trocar capa' : 'Escolher capa da galeria'}<input type="file" accept="image/*" hidden data-on="capa"></label><div id="capaPrev" class="xs mut" style="margin-top:6px">${p.capa_url ? 'Já tem capa.' : (ehMeta ? 'A capa aparece no topo da meta (opcional).' : 'A capa aparece no topo do projeto (opcional).')}</div></div>
  <label class="f">Cor</label>${corPicks(p.cor)}
  <label class="f">Fundo do widget</label>${fundoPicks(p.id ? String(cfg('fundo|' + p.id) || '') : '', p.cor)}
  ${novo ? escolherModelo('desafio') : ''}
  <label class="f">Status</label>${picks('status', Object.entries(STATUS), statusDe(p))}
  ${campoHorarios(p.lembrete)}
  <div style="height:16px"></div><button class="btn full" data-act="salvarProjeto" data-id="${e(p.id || '')}">${novo ? 'Criar' : 'Salvar'}</button></form>`);
}
function folhaItem(pid, tipo, it) {
  it = it || {};
  folha(`<h2>${it.id ? 'Editar' : 'Adicionar'}</h2><form onsubmit="return false">
  <label class="f">Título</label><input name="titulo" value="${e(it.titulo || '')}" required>
  <div class="li-caixa"><div class="li-topo"><label class="f">Texto</label><button type="button" class="li-abre" data-li="abrir" aria-label="Expandir a nota">${LI_EXPANDIR}</button></div>
  <div class="li-barra"><button type="button" data-li="marca" aria-label="Lista">•</button><button type="button" data-li="numero" aria-label="Lista numerada">1.</button><button type="button" data-li="tarefa" aria-label="Item de marcar">☑</button><button type="button" data-li="fora" aria-label="Voltar um nível">⇤</button><button type="button" data-li="dentro" aria-label="Recuar">⇥</button><button type="button" class="li-pronto" data-li="fechar">Pronto</button></div>
  <textarea name="conteudo" rows="6" data-lista>${e(liArrumar(it.conteudo || ''))}</textarea></div>
  <label class="f">Prazo (opcional)</label><input type="date" name="prazo" value="${e(it.prazo || '')}">
  <div style="height:16px"></div><button class="btn full" data-act="salvarItem" data-id="${e(it.id || '')}" data-p="${e(pid)}" data-v="${e(tipo)}">Salvar</button>
  ${it.id ? `<div style="height:8px"></div><button class="btn danger full" data-act="tirarItem" data-id="${e(it.id)}">Excluir</button>` : ''}</form>`);
}
/* listas como no Notion: "- " vira bolinha, Enter continua, Enter na linha vazia sai, ⇥ e ⇤ mudam o nível */
const LI_BOLA = ['•', '◦', '▪'], LI_LINHA = /^( *)([•◦▪☐☑]|\d+\.) (.*)$/;
const LI_EXPANDIR = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/></svg>';
const liBola = esp => LI_BOLA[Math.floor(esp / 4) % 3];
const liArrumar = t => String(t).replace(/^( *)[-*•◦▪] /gm, (m, esp) => esp + liBola(esp.length) + ' ');
// troca o trecho [de, ate] e põe o cursor em "cursor"
function liPor(el, de, ate, texto, cursor) { el.setRangeText(texto, de, ate, 'end'); el.setSelectionRange(cursor, cursor); }
function liAcao(el, acao) {
  const v = el.value, p = el.selectionStart, de = v.lastIndexOf('\n', p - 1) + 1, fim = v.indexOf('\n', p), ate = fim < 0 ? v.length : fim;
  const linha = v.slice(de, ate), m = LI_LINHA.exec(linha), recuo = linha.length - linha.trimStart().length;
  let nova = linha;
  const resto = m ? m[3] : linha.trimStart(), ini = ' '.repeat(recuo);
  if (acao === 'marca') nova = m && LI_BOLA.includes(m[2]) ? ini + resto : ini + liBola(recuo) + ' ' + resto;
  else if (acao === 'numero') { // continua a contagem da linha de cima
    const acima = LI_LINHA.exec(v.slice(v.lastIndexOf('\n', de - 2) + 1, Math.max(0, de - 1)));
    nova = m && /\d/.test(m[2]) ? ini + resto : ini + (acima && /\d/.test(acima[2]) ? parseInt(acima[2], 10) + 1 : 1) + '. ' + resto;
  } else if (acao === 'tarefa') nova = ini + (m && m[2] === '☐' ? '☑ ' : '☐ ') + resto; // tocou de novo: marca como feito
  else {
    const esp = acao === 'dentro' ? Math.min(12, recuo + 4) : Math.max(0, recuo - 4);
    nova = ' '.repeat(esp) + linha.trimStart().replace(/^[•◦▪] /, liBola(esp) + ' ');
  }
  liPor(el, de, ate, nova, Math.max(de, p + nova.length - linha.length));
}
document.addEventListener('input', ev => {
  const el = ev.target; if (!el.matches || !el.matches('textarea[data-lista]') || /^delete/.test(ev.inputType || '')) return;
  const v = el.value, p = el.selectionStart, de = v.lastIndexOf('\n', p - 1) + 1;
  if (v[p - 1] === ' ' && /^ *[-*] $/.test(v.slice(de, p))) return liPor(el, p - 2, p - 1, liBola(p - 2 - de), p);
  if (v[p - 1] === ' ' && /^ *\[\] $/.test(v.slice(de, p))) return liPor(el, p - 3, p - 1, '☐', p - 1);
  if (v[p - 1] !== '\n' || !/insert(LineBreak|Paragraph|Text|CompositionText)/.test(ev.inputType || '')) return;
  const antes = v.lastIndexOf('\n', p - 2) + 1, m = LI_LINHA.exec(v.slice(antes, p - 1));
  if (!m) return;
  if (!m[3].trim()) { // Enter na bolinha vazia: volta um nível ou sai da lista
    const esp = m[1].length - 4, nova = esp >= 0 ? ' '.repeat(esp) + liBola(esp) + ' ' : '';
    return liPor(el, antes, p, nova, antes + nova.length);
  }
  const marca = /\d/.test(m[2]) ? (parseInt(m[2], 10) + 1) + '.' : m[2] === '☑' ? '☐' : m[2];
  liPor(el, p, p, m[1] + marca + ' ', p + m[1].length + marca.length + 1);
});
// no computador, Tab e Shift+Tab também mudam o nível
document.addEventListener('keydown', ev => { if (ev.key === 'Tab' && ev.target.matches && ev.target.matches('textarea[data-lista]')) { ev.preventDefault(); liAcao(ev.target, ev.shiftKey ? 'fora' : 'dentro'); } });
// os botões não podem tirar o cursor do texto (senão o teclado fecha)
document.addEventListener('pointerdown', ev => { if (ev.target.closest && ev.target.closest('[data-li]')) ev.preventDefault(); });
document.addEventListener('click', ev => {
  const b = ev.target.closest && ev.target.closest('[data-li]'); if (!b) return;
  const el = b.closest('form').querySelector('textarea[data-lista]'), acao = b.dataset.li;
  if (acao === 'abrir' || acao === 'fechar') { b.closest('.sheet').classList.toggle('li-cheia', acao === 'abrir'); if (acao === 'abrir') el.focus(); else el.blur(); return; }
  el.focus(); liAcao(el, acao);
});
function folhaExercicio(tid, x) {
  x = x || { series: 3 };
  folha(`<h2>${x.id ? 'Editar exercício' : 'Novo exercício'}</h2><form onsubmit="return false">
  <label class="f">Nome</label><input name="nome" value="${e(x.nome || '')}" required>
  <div class="grid2"><div><label class="f">Séries</label><input name="series" inputmode="numeric" value="${e(x.series || '')}"></div><div><label class="f">Repetições ou tempo</label><input name="reps_ou_tempo" value="${e(x.reps_ou_tempo || '')}" placeholder="12 ou 30 s"></div></div>
  ${camposCarga(x)}
  <label class="f">Descanso (segundos)</label><input name="descanso_s" inputmode="numeric" value="${e(x.descanso_s ?? '')}" placeholder="vazio = 45">
  <label class="f">Observação</label><input name="obs" value="${e(x.obs || '')}" placeholder="Dica de execução">
  <div style="height:16px"></div><button class="btn full" data-act="salvarExercicio" data-id="${e(x.id || '')}" data-p="${e(tid)}">Salvar</button></form>`);
}
function folhaRefeicao(r) {
  r = r || {};
  folha(`<h2>${r.id ? 'Editar refeição' : 'Nova refeição no plano'}</h2><form onsubmit="return false">
  <div class="grid2"><div><label class="f">Horário da notificação</label><input type="time" name="horario" value="${e(r.horario || '')}"></div><div><label class="f">Proteína (g)</label><input name="proteina_g" inputmode="numeric" value="${e(r.proteina_g || '')}"></div></div>
  <div class="grid2"><div><label class="f">Carboidrato (g)</label><input name="carbo_g" inputmode="numeric" value="${e(macro(r.id).c || '')}"></div><div><label class="f">Gordura (g)</label><input name="gordura_g" inputmode="numeric" value="${e(macro(r.id).g || '')}"></div></div>
  <label class="f">Nome</label><input name="nome" value="${e(r.nome || '')}" required>
  <label class="f">O que comer</label><textarea name="descricao">${e(r.descricao || '')}</textarea>
  <div style="height:16px"></div><button class="btn full" data-act="salvarRefeicao" data-id="${e(r.id || '')}">Salvar</button>
  ${r.id ? `<div style="height:8px"></div><button class="btn danger full" data-act="tirarRefeicao" data-id="${e(r.id)}">Tirar do plano</button>` : ''}</form>`);
}

/* ---------- ações ---------- */
const ACT = {
  ...ACT_TREINOS,
  ...ASSISTENTE_ACT,
  impAbrir: d => { const i = imprevisto(d.id, d.d) || {}; folhaImprevisto(d.id, d.d, i.t || (d.id.startsWith('rt') ? 'Rotina' : 'Profissional'), i.c || ''); },
  impTipo: d => folhaImprevisto(d.id, d.d, d.v, ''),
  impCat: d => folhaImprevisto(d.id, d.d, d.tipo, d.v),
  impNova: d => folhaImprevisto(d.id, d.d, d.tipo, '', true),
  impCriar: d => {
    const nome = formDados().cat.trim(); if (!nome) return toast('Dá um nome pra categoria');
    if (!catsDe(d.tipo).includes(nome)) { const x = lerJson(cfg('imp_cats'), {}); x[d.tipo] = (x[d.tipo] || []).concat(nome); setCfg('imp_cats', JSON.stringify(x)); }
    folhaImprevisto(d.id, d.d, d.tipo, nome);
  },
  impSalvar: d => { if (!d.v) return toast('Escolhe uma categoria'); impApagar(d.id, d.d, d.id); setCfg('imp|' + d.d + '|' + d.id, JSON.stringify({ t: d.tipo, c: d.v })); fecharTudo(); render(); toast('Imprevisto registrado'); },
  impTirar: d => { impApagar(d.id, d.d); fecharTudo(); render(); },
  copiarChave: () => {
    const c = conn(), chave = `melhordesi://conectar?u=${encodeURIComponent(c.url || '')}&k=${encodeURIComponent(c.k || '')}`;
    navigator.clipboard.writeText(chave).then(() => toast('Chave copiada. Cole no app de widgets.'), () => toast('Não deu pra copiar.'));
  },
  anaPer: d => { ST.anaPer = d.v; render(); },
  anaAno: d => { ST.anaAno = d.v; render(); },
  menu: abrirMenu,
  rodaAbrir: (d, el) => el.closest('.drawer').querySelector('.it.meio').click(),
  fechar: fecharTudo,
  voltar: () => { if (history.length > 1) history.back(); else location.hash = '#/inicio'; },
  ir: d => { location.hash = d.h; },
  rapido: () => folha(`<h2>Adicionar</h2>${assisOn() ? '<button class="btn full" data-act="asAbrir">🎤 Falar com a Brisa</button>' : ''}<div class="qa">
    <button data-act="novoLanc"><span>💸</span>Gasto ou entrada</button><button data-act="novoHabito"><span>✅</span>Hábito</button>
    <button data-act="novoProjeto"><span>🗂</span>Projeto</button><button data-act="novoProjeto" data-v="meta"><span>🎯</span>Meta</button><button data-act="anotarFora"><span>🍽</span>Comi fora do plano</button>
    <button data-act="ir" data-h="#/perfil"><span>⚖️</span>Peso de hoje</button><button data-act="agua" data-n="0.25"><span>💧</span>+ 1 copo d'água</button></div>`),
  pick: (d, el) => {
    const g = el.closest('[data-grupo]'); g.querySelectorAll('.on').forEach(b => b.classList.remove('on')); el.classList.add('on');
    const inp = el.closest('form').querySelector(`[name="${d.n}"]`); if (inp) inp.value = d.v;
    mostrarSe(d.n, d.v);
    if (d.n === 'periodo') { const h = el.closest('form').querySelector('[name=horario]'); if (h && h.value && periodoDe(h.value) !== d.v) h.value = ''; }
    if (d.n === 'tipo') { const c = el.closest('form').querySelector('[name=categoria]'); if (c && el.closest('form').querySelector('.catsel')) { c.value = ''; el.closest('form').querySelector('[name=sub]').value = ''; el.closest('form').querySelector('.catsel').innerHTML = catRotulo(''); } }
    if (d.n === 'rep') posRodas();
    if (d.n === 'icone' && d.v === 'capa') el.closest('form').querySelector('[data-on=capa]').click();
  },
  tog: (d, el) => el.classList.toggle('on'),
  rodaVai: (d, el) => { const r = el.parentElement, i = [...r.children].indexOf(el); marcaRoda(r, i); r.scrollTo({ top: i * 40, behavior: 'smooth' }); },
  pagar: d => {
    const l = achaLanc(d.id); if (!l) return;
    if (!acha('Fin_Lancamentos', l.id)) put('Fin_Lancamentos', l);
    if (pago(l.id)) apaga('Config', { chave: 'pago|' + l.id }); else setCfg('pago|' + l.id, '1');
    fecharTudo(); render();
  },
  hab: d => { marcarHabito(d.id, d.d); render(); },
  habDia: d => { marcarHabito(d.id, d.d); render(); },
  habMes: d => { ST.habMes[d.id] = mesAdd(ST.habMes[d.id] || today().slice(0, 7), +d.n); render(); },
  novoHabito: () => folhaHabito(),
  editHabito: d => folhaHabito(T('Habitos').find(h => h.id === d.id)),
  salvarHabito: d => {
    const f = formDados();
    if (!f.nome.trim()) return toast('Dá um nome pro hábito');
    const dias = $$('.sheet .dsel .on').map(b => b.dataset.dia).join(',');
    const base = d.id ? T('Habitos').find(h => h.id === d.id) : { id: uid('h'), ativo: true, ordem: T('Habitos').length + 1, criado_em: today() };
    put('Habitos', Object.assign({}, base, { nome: f.nome.trim(), emoji: f.emoji, cor: f.cor, frequencia: f.frequencia, dias_semana: f.frequencia === 'semana' ? dias : '', vezes: f.frequencia === 'vezes' ? num(f.vezes) : '', lembrete: f.lembrete,
      periodo: f.horario ? periodoDe(f.horario) : f.periodo, horario: f.horario, pilar: f.pilar !== undefined ? f.pilar : (base.pilar || '') }));
    fecharTudo(); render(); toast(d.id ? 'Hábito salvo' : 'Hábito criado 💪');
  },
  pausarHabito: d => { const h = T('Habitos').find(x => x.id === d.id); put('Habitos', Object.assign({}, h, { ativo: !(B(h.ativo) || h.ativo === '') })); render(); },
  excluirHabito: d => folha(`<h2>Excluir hábito?</h2><p class="mut">O histórico de dias feitos continua guardado.</p><button class="btn danger full" data-act="excluirHabitoOk" data-id="${e(d.id)}">Excluir</button>`),
  excluirHabitoOk: d => { apaga('Habitos', T('Habitos').find(x => x.id === d.id)); fecharTudo(); location.hash = '#/evolucao/hab'; },
  trocarFotoAutor: d => folha(`<h2>Foto de ${e(d.v)}</h2><p class="sm mut">Escolha uma da galeria. Ela aparece em preto e branco.</p><label class="btn full">Escolher foto<input type="file" accept="image/*" hidden data-on="fotoDoAutor" data-v="${e(d.v)}"></label>`),
  outraFrase: () => {
    const f = frasesAtivas(); if (f.length < 2) return;
    const atual = fraseDoDia(); let x; do { x = f[Math.floor(Math.random() * f.length)]; } while (x.id === atual.id);
    DB.meta.frase = { d: today(), id: x.id }; salvar(); render();
  },
  sobreAutor: d => { folha(`<h2>${e(chaveAutor(d.a))}</h2><p style="line-height:1.5;margin:8px 0 14px">${e(bioAutor(d.a))}</p><button class="btn full" data-act="fechar">Fechar</button>`); },
  favFrase: d => { const f = T('Frases').find(x => x.id === d.id); if (f) { put('Frases', Object.assign({}, f, { favorita: !B(f.favorita) })); render(); } },
  novaFrase: () => folha(`<h2>Nova frase</h2><form onsubmit="return false"><label class="f">Frase</label><textarea name="texto" required></textarea><label class="f">Autor</label><input name="autor" value="M.S">
    <label class="f">Tema</label>${picks('tema', TEMAS, (temasEscolhidos()[0] || 'disciplina'))}<div style="height:16px"></div><button class="btn full" data-act="salvarFrase">Salvar</button></form>`),
  salvarFrase: () => { const f = formDados(); if (!f.texto.trim()) return; put('Frases', { id: uid('f'), texto: f.texto.trim(), autor: f.autor, origem: 'original', tema: f.tema, favorita: false, ativa: true }); fecharTudo(); render(); toast('Frase guardada'); },
  tomFrase: d => { setCfg('frase_tom', d.v); render(); },

  novoTreino: () => folha(`<h2>Novo treino</h2><form onsubmit="return false"><label class="f">Nome</label><input name="nome" placeholder="Ex.: Corpo todo" required>
    <label class="f">Dia</label><select name="dia">${DOW.map(d => `<option value="${d}">${DOWL[d]}</option>`).join('')}</select><label class="f">Resumo</label><input name="resumo">
    <div style="height:16px"></div><button class="btn full" data-act="salvarTreino">Criar</button></form>`),
  salvarTreino: () => { const f = formDados(); if (!f.nome.trim()) return; const id = uid('t'); put('Treinos', { id, nome: f.nome.trim(), dia_semana: f.dia, resumo: f.resumo, cor: VIVID[T('Treinos').length % 8], aquecimento: '5 min', final: '5 min alongar', ordem: T('Treinos').length + 1 }); fecharTudo(); location.hash = '#/treino/' + id; },
  excluirTreino: d => folha(`<h2>Excluir treino?</h2><p class="mut">Os exercícios dele saem junto.</p><button class="btn danger full" data-act="excluirTreinoOk" data-id="${e(d.id)}">Excluir</button>`),
  excluirTreinoOk: d => { exercicios(d.id).forEach(x => apaga('Treino_Exercicios', x)); apaga('Treinos', T('Treinos').find(t => t.id === d.id)); fecharTudo(); location.hash = '#/saude/treinos'; },
  novoExercicio: d => folhaExercicio(d.id),
  editExercicio: d => { const x = T('Treino_Exercicios').find(y => y.id === d.id); folhaExercicio(x.treino_id, x); },
  salvarExercicio: d => {
    const f = formDados(); if (!f.nome.trim()) return toast('Dá um nome');
    const base = d.id ? T('Treino_Exercicios').find(y => y.id === d.id) : { id: uid('e'), treino_id: d.p, ordem: exercicios(d.p).length + 1 };
    put('Treino_Exercicios', Object.assign({}, base, { nome: f.nome.trim(), series: num(f.series) || f.series, reps_ou_tempo: f.reps_ou_tempo, carga: f.tipo_carga === 'pc' ? 'PC' : f.carga.trim() === '' ? '' : num(f.carga), descanso_s: f.descanso_s.trim() === '' ? '' : num(f.descanso_s), obs: f.obs }));
    fecharTudo(); render();
    if (location.hash.startsWith('#/exercicios')) toast('Adicionado ao treino');
  },
  moverEx: d => {
    const x = T('Treino_Exercicios').find(y => y.id === d.id); const lista = exercicios(x.treino_id);
    const i = lista.indexOf(x), j = i + (+d.n); if (j < 0 || j >= lista.length) return;
    [lista[i], lista[j]] = [lista[j], lista[i]];
    lista.forEach((y, k) => { if (num(y.ordem) !== k + 1) put('Treino_Exercicios', Object.assign({}, y, { ordem: k + 1 })); });
    render();
  },
  tirarEx: d => { apaga('Treino_Exercicios', T('Treino_Exercicios').find(y => y.id === d.id)); render(); toast('Exercício removido'); },
  terminarTA: () => {
    clearInterval(timerTA); const hoje = today();
    Object.entries(TA.sets).forEach(([eid, s]) => s.forEach((v, i) => { if (v) put('Treino_Registro', { data: hoje, treino_id: TA.id, exercicio_id: eid, serie: i + 1, feito: true }); }));
    if (!Object.values(TA.sets).some(s => s.some(Boolean))) put('Treino_Registro', { data: hoje, treino_id: TA.id, exercicio_id: '', serie: 0, feito: true });
    const h = habitoPorNome('treino'); if (h) marcarHabito(h.id, hoje, true);
    TA.durou = TA.t0 ? Date.now() - TA.t0 : 0; TA.fim = true; render();
  },
  fimTA: () => { TA = null; location.hash = '#/inicio'; },

  refeicao: d => { const hoje = today(); const r = acha('Refeicoes_Registro', hoje + '|' + d.id); put('Refeicoes_Registro', { data: hoje, refeicao_id: d.id, feito: !(r && B(r.feito)) }); render(); },
  agua: d => {
    const hoje = today(); const r = acha('Refeicoes_Registro', hoje + '|agua');
    const v = Math.max(0, Math.round((num(r && r.quantidade_l) + num(d.n)) * 100) / 100);
    put('Refeicoes_Registro', { data: hoje, refeicao_id: 'agua', quantidade_l: v });
    const meta = num(pf('meta_agua_l')) || 3; const h = habitoPorNome('água') || habitoPorNome('agua');
    if (h && v >= meta && !feito(h.id, hoje)) { marcarHabito(h.id, hoje, true); toast('Meta de água batida 💧'); } else toast(`Água: ${v.toLocaleString('pt-BR')} L`);
    fecharTudo(); render();
  },
  anotarFora: () => folha(`<h2>Comi fora do plano</h2><form onsubmit="return false"><label class="f">O que foi</label><input name="descricao" required placeholder="Ex.: 2 fatias de pizza">
    <label class="f">Calorias (se souber)</label><input name="kcal" inputmode="numeric"><div style="height:16px"></div><button class="btn full" data-act="salvarFora">Anotar</button></form>`),
  salvarFora: () => { const f = formDados(); if (!f.descricao.trim()) return; put('Refeicoes_Registro', { data: today(), refeicao_id: uid('x'), feito: true, fora_do_plano: true, descricao: f.descricao.trim(), kcal: num(f.kcal) || '' }); fecharTudo(); render(); toast('Anotado, sem culpa'); },
  tirarFora: d => { apaga('Refeicoes_Registro', acha('Refeicoes_Registro', today() + '|' + d.id)); render(); },
  novaRefeicao: () => folhaRefeicao(),
  editRefeicao: d => folhaRefeicao(T('Refeicoes_Plano').find(r => r.id === d.id)),
  salvarRefeicao: d => {
    const f = formDados(); if (!f.nome.trim()) return;
    const base = d.id ? T('Refeicoes_Plano').find(r => r.id === d.id) : { id: uid('r'), ativo: true, ordem: T('Refeicoes_Plano').length + 1 };
    put('Refeicoes_Plano', Object.assign({}, base, { horario: f.horario, nome: f.nome.trim(), descricao: f.descricao, proteina_g: num(f.proteina_g) || '' }));
    if (num(f.carbo_g) || num(f.gordura_g) || macro(base.id).c || macro(base.id).g) setCfg('macro|' + base.id, JSON.stringify({ c: num(f.carbo_g), g: num(f.gordura_g) }));
    fecharTudo(); render();
  },
  tirarRefeicao: d => { const r = T('Refeicoes_Plano').find(x => x.id === d.id); put('Refeicoes_Plano', Object.assign({}, r, { ativo: false })); fecharTudo(); render(); },

  finMes: d => { ST.finMes = mesAdd(ST.finMes || today().slice(0, 7), +d.n); ST.catSel = null; ST.legTopo = 0; render(); },
  finCat: (d, el) => {
    ST.catSel = ST.catSel === d.v ? null : d.v;
    pintaRosca();
    // tocou na fatia: leva a lista até a linha dela
    const leg = $('.leg'), linha = leg && leg.querySelector('.lg.on');
    if (linha && el.classList.contains('fatia')) leg.scrollTo({ top: Math.max(0, linha.offsetTop - leg.clientHeight / 2 + linha.offsetHeight / 2), behavior: 'smooth' });
  },
  novoLanc: d => folhaLanc(d && d.rep),
  escolherCartoes: () => folha(`<h2>Meus cartões</h2><p class="mut sm" style="margin-top:0">Marque só os que você quer usar.</p>
    <div class="card list">${T('Fin_Cartoes').map(c => `<div class="li" data-act="usarCartao" data-v="${e(c.nome)}"><i class="bola" style="background:${e(c.cor || '#888')}"></i><span class="sp">${e(c.nome)}</span><button type="button" class="ck pg ${cartaoEmUso(c) ? 'on' : ''}" aria-label="Usar ${e(c.nome)}">✓</button></div>`).join('') || '<div class="empty">Nenhum cartão ainda.</div>'}</div>
    <button class="btn ghost full" data-act="novoCartao">+ Novo cartão</button><div style="height:8px"></div>
    <button class="btn ghost full" data-act="ir" data-h="#/cartoes">Cor, vencimento e excluir</button>`),
  usarCartao: (d, el) => {
    const c = acha('Fin_Cartoes', d.v), usar = !cartaoEmUso(c);
    put('Fin_Cartoes', Object.assign({}, c, { ativo: usar }));
    el.querySelector('.ck').classList.toggle('on', usar); render();
  },
  calcAbrir: (d, el) => {
    const form = el.closest('form'); if (form.querySelector('.teclado')) return fecharCalc(form);
    const inp = form.querySelector('[name=valor]'); inp.readOnly = true; inp.blur();
    el.closest('.grid2').insertAdjacentHTML('afterend', `<div class="teclado">${TECLAS.map(k => `<button type="button" data-act="calcTecla" data-k="${k}" class="${/[÷×−+=C⌫]/.test(k) ? 'op' : k === 'OK' ? 'ok' : k === '0' ? 'zero' : ''}">${k}</button>`).join('')}</div>`);
  },
  calcTecla: (d, el) => {
    const form = el.closest('form'), inp = form.querySelector('[name=valor]'), k = d.k;
    let v = inp.value;
    if (k === 'OK') return fecharCalc(form);
    if (k === 'C') v = '';
    else if (k === '⌫') v = v.slice(0, -1);
    else if (k === '=') v = v ? emReais(calcular(v)) : '';
    else if (/[÷×−+]/.test(k)) v = v ? v.replace(/[÷×−+]$/, '') + k : '';
    else if (k === ',') v = /,\d*$/.test(v) ? v : v + (/\d$/.test(v) ? ',' : '0,');
    else v += k;
    inp.value = v; inp.scrollLeft = inp.scrollWidth; resumoRec(form);
  },
  cartAbrir: d => { const a = ST.cartAberto || (ST.cartAberto = {}); a[d.v] = !a[d.v]; render(); },
  pagarCartao: d => quitarCartao(d.v, true),
  pagarFatura: d => pagarFatura(d.v, d.m),
  editarCartao: d => folhaCartao(d.v),
  novoNoCartao: d => {
    folhaLanc();
    const chip = [...document.querySelectorAll('.sheet [data-n=cartao]')].find(b => b.dataset.v === d.v); if (chip) ACT.pick(chip.dataset, chip);
    const m = ST.finMes || today().slice(0, 7); if (m !== today().slice(0, 7)) $('.sheet [name=data]').value = m + '-01';
  },
  salvarLanc: () => {
    const f = formDados(); const valor = calcular(f.valor);
    if (valor <= 0) return toast('Coloca o valor');
    const categoria = f.categoria || (f.tipo === 'entrada' ? 'Renda' : 'Outros'), sub = f.sub || '';
    const cartao = f.cartao;
    if (!cartao) return toast('Escolhe o banco');
    const desc = f.descricao.trim() || sub || categoria;
    const base = { tipo: f.tipo, categoria, forma: '', cartao, criado_em: new Date().toISOString() };
    const freq = f.frequencia || 'mensal';
    if (f.rep === 'parcelado') {
      const n = Math.max(2, Math.round(num(f.parcelas))); const g = uid('g');
      const p = Math.floor(valor * 100 / n) / 100;
      for (let i = 0; i < n; i++) setSub(g + '_' + (i + 1), sub);
      for (let i = 0; i < n; i++) put('Fin_Lancamentos', Object.assign({}, base, { id: g + '_' + (i + 1), data: dataN(f.data, freq, i), descricao: `${desc} (${i + 1}/${n})`, valor: i === n - 1 ? Math.round((valor - p * (n - 1)) * 100) / 100 : p, parcela: i + 1, parcelas_total: n, grupo_id: g }));
      toast(`${n} parcelas lançadas`);
    } else if (f.rep === 'fixa') {
      const rid = uid('r'); setSub(rid, sub);
      put('Fin_Recorrentes', { id: rid, descricao: desc, valor, categoria, forma: '', cartao, tipo: 'fixa', movimento: f.tipo, frequencia: freq, parcelas_total: f.vezes ? num(f.vezes) : '', dia: +f.data.slice(8), inicio: f.data, ativo: true, lembrete: true });
      gerarRecorrentes(); toast('Conta fixa criada');
    } else { const id = uid('l'); setSub(id, sub); put('Fin_Lancamentos', Object.assign({}, base, { id, data: f.data, descricao: desc, valor })); toast('Lançado'); }
    fecharTudo(); render();
  },
  verLanc: d => {
    const l = achaLanc(d.id);
    const fixa = l.recorrente_id && T('Fin_Recorrentes').find(x => x.id === l.recorrente_id);
    const verbo = l.tipo === 'entrada' ? 'recebido' : 'pago';
    folha(`<h2>Editar lançamento</h2><form onsubmit="return false">
    <div class="grid2"><div><label class="f">Valor (R$)</label>${campoValor(emReais(num(l.valor)))}</div><div><label class="f">Data</label><input name="data" type="date" value="${e(String(l.data).slice(0, 10))}"></div></div>
    <label class="f">Descrição</label><input name="descricao" value="${e(l.descricao || '')}">
    <label class="f">Categoria</label><input type="hidden" name="categoria" value="${e(l.categoria || '')}"><input type="hidden" name="sub" value="${e(subDe(l))}"><button type="button" class="catsel" data-act="catAbrir" data-l="${e(l.id)}">${catRotulo(l.categoria, subDe(l))}</button>
    <label class="f">Banco</label>${picks('cartao', bancos(), l.cartao || '')}
    ${fixa ? `<label class="f">Mudar</label>${picks('escopo', [['um', 'Só este mês'], ['todos', 'Este e os próximos']], 'um')}` : ''}
    </form><div style="height:16px"></div>
    <button class="btn full" data-act="salvarEdicao" data-id="${e(l.id)}">Salvar alterações</button><div style="height:8px"></div>
    <button class="btn ghost full" data-act="pagarEditando" data-id="${e(l.id)}">${pago(l.id) ? 'Desmarcar ' + verbo : 'Marcar como ' + verbo}</button><div style="height:8px"></div>
    <button class="btn danger full" data-act="tirarLanc" data-id="${e(l.id)}">${l.recorrente_id ? 'Cancelar este mês' : 'Excluir lançamento'}</button>
    ${l.grupo_id ? `<div style="height:8px"></div><button class="btn danger full" data-act="tirarGrupo" data-id="${e(l.grupo_id)}">Excluir todas as parcelas</button>` : ''}`);
  },
  salvarEdicao: d => { if (!gravarEdicao(d.id)) return; fecharTudo(); render(); toast('Lançamento atualizado'); },
  pagarEditando: d => { if (gravarEdicao(d.id)) ACT.pagar(d); },
  catAbrir: (d, el) => {
    const lanc = el.dataset.l || '';
    const tipo = lanc ? (achaLanc(lanc).tipo === 'entrada' ? 'entrada' : 'saida') : $('.sheet [name=tipo]').value;
    CP = { tipo };
    const cs = catsDoTipo(tipo);
    catPainel(cs.length === 1 ? cs[0].nome : '');
  },
  catVer: d => catPainel(d.v),
  catVoltar: () => catPainel(''),
  catFechar,
  catNovo: () => { catPainel(CP.cat, true); $('.catp [name=novo]').focus(); },
  catCriar: () => {
    const n = $('.catp [name=novo]').value.trim(); if (!n) return toast('Dá um nome');
    if (!acha('Fin_Categorias', n)) put('Fin_Categorias', { nome: n, cor: VIVID[T('Fin_Categorias').length % 8], tipo: CP.tipo, limite_mensal: '', ordem: T('Fin_Categorias').length + 1 });
    catPainel(n);
  },
  subCriar: () => {
    const n = $('.catp [name=novo]').value.trim(); if (!n) return toast('Dá um nome');
    if (!subsDe(CP.cat).includes(n)) { const x = subsExtras(); x[CP.cat] = (x[CP.cat] || []).concat(n); setCfg('subcats', JSON.stringify(x)); }
    catEscolhida(n);
  },
  catOk: d => catEscolhida(d.v),
  subsVer: d => folha(`<h2>${e(d.v)}</h2><div class="card list">${subsDe(d.v).map(x => `<div class="li"><span class="sp">${e(x)}</span>${(subsExtras()[d.v] || []).includes(x) ? `<button class="ibtn" style="width:34px;height:34px;color:#FF8A95" data-act="subTirar" data-v="${e(d.v)}" data-s="${e(x)}">×</button>` : ''}</div>`).join('') || '<div class="empty">Nenhuma ainda.</div>'}</div>
    <form onsubmit="return false" class="row" style="margin-top:12px"><input name="novo" placeholder="Nova subcategoria" maxlength="40"><button class="btn sm" data-act="subAdd" data-v="${e(d.v)}">Criar</button></form>`),
  subAdd: d => {
    const n = formDados().novo.trim(); if (!n) return toast('Dá um nome');
    if (!subsDe(d.v).includes(n)) { const x = subsExtras(); x[d.v] = (x[d.v] || []).concat(n); setCfg('subcats', JSON.stringify(x)); }
    fecharTudo(); render(); ACT.subsVer(d);
  },
  subTirar: (d, el) => { const x = subsExtras(); x[d.v] = (x[d.v] || []).filter(s => s !== el.dataset.s); setCfg('subcats', JSON.stringify(x)); fecharTudo(); render(); ACT.subsVer(d); },
  tirarLanc: d => { const l = achaLanc(d.id); if (l.recorrente_id) put('Fin_Lancamentos', Object.assign({}, l, { cancelado: true })); else apaga('Fin_Lancamentos', l); fecharTudo(); render(); },
  tirarGrupo: d => { T('Fin_Lancamentos').filter(l => l.grupo_id === d.id).forEach(l => apaga('Fin_Lancamentos', l)); fecharTudo(); render(); },
  novaCat: () => folha(`<h2>Nova categoria</h2><form onsubmit="return false"><label class="f">Nome</label><input name="nome" required>
    <label class="f">Tipo</label>${picks('tipo', [['saida', 'Gasto'], ['entrada', 'Entrada']], 'saida')}<label class="f">Cor</label>${corPicks(VIVID[T('Fin_Categorias').length % 8])}
    <div style="height:16px"></div><button class="btn full" data-act="salvarCat">Criar</button></form>`),
  salvarCat: () => { const f = formDados(); const n = f.nome.trim(); if (!n) return; if (acha('Fin_Categorias', n)) return toast('Já existe'); put('Fin_Categorias', { nome: n, cor: f.cor, tipo: f.tipo, limite_mensal: '', ordem: T('Fin_Categorias').length + 1 }); fecharTudo(); render(); },
  tirarCat: d => { if (T('Fin_Lancamentos').some(l => l.categoria === d.id)) return toast('Tem lançamentos nessa categoria'); apaga('Fin_Categorias', acha('Fin_Categorias', d.id)); render(); },
  novoCartao: () => folhaCartao(),
  salvarCartao: d => {
    const f = formDados(), novo = f.nome.trim(), velho = d.v;
    if (!novo) return toast('Dá um nome pro cartão');
    if (novo !== velho && acha('Fin_Cartoes', novo)) return toast('Já existe um cartão com esse nome');
    const dia = Math.round(num(f.dia_vencimento));
    if (dia && (dia < 1 || dia > 31)) return toast('O dia vai de 1 a 31');
    const antes = velho ? acha('Fin_Cartoes', velho) : null;
    put('Fin_Cartoes', Object.assign({ ativo: true }, antes, { nome: novo, cor: f.cor || (antes && antes.cor) || VIVID[2], dia_vencimento: dia || '' }));
    if (antes && novo !== velho) { // trocou o nome: leva junto os lançamentos e as contas fixas
      ['Fin_Lancamentos', 'Fin_Recorrentes'].forEach(t => T(t).filter(x => x.cartao === velho).forEach(x => put(t, Object.assign({}, x, { cartao: novo }))));
      apaga('Fin_Cartoes', antes);
    }
    fecharTudo(); render(); toast('Cartão salvo');
  },
  tirarCartao: d => { apaga('Fin_Cartoes', acha('Fin_Cartoes', d.id)); render(); },
  tirarConta: d => folha(`<h2>Excluir conta fixa?</h2><p class="mut">Os meses já lançados continuam. Ela só para de se repetir.</p><button class="btn danger full" data-act="tirarContaOk" data-id="${e(d.id)}">Excluir</button>`),
  tirarContaOk: d => { apaga('Fin_Recorrentes', T('Fin_Recorrentes').find(r => r.id === d.id)); fecharTudo(); render(); },
  editCaixinha: d => {
    const c = (d && d.id && T('Fin_Caixinhas').find(x => x.id === d.id)) || { cor: VIVID[T('Fin_Caixinhas').length % 8], emoji: '💰' };
    folha(`<h2>${c.id ? 'Editar caixinha' : 'Nova caixinha'}</h2><form onsubmit="return false"><label class="f">Nome</label><input name="nome" value="${e(c.nome || '')}" required>
    <div class="grid2"><div><label class="f">Meta (R$)</label><input name="meta_valor" inputmode="decimal" value="${e(c.meta_valor || '')}"></div><div><label class="f">Até quando</label><input type="date" name="prazo" value="${e(c.prazo || '')}"></div></div>
    <label class="f">Ícone</label>${emojiPicks(c.emoji)}<label class="f">Cor</label>${corPicks(c.cor)}<label class="f">Fundo do widget</label>${fundoPicks(c.id ? String(cfg('fundo|' + c.id) || '') : '', c.cor || corDe(c.id))}
    <div style="height:16px"></div><button class="btn full" data-act="salvarCaixinha" data-id="${e(c.id || '')}">Salvar</button></form>`);
  },
  salvarCaixinha: d => {
    const f = formDados(); if (!f.nome.trim()) return;
    const base = d.id ? T('Fin_Caixinhas').find(x => x.id === d.id) : { id: uid('c'), guardado: 0, criado_em: today() };
    put('Fin_Caixinhas', Object.assign({}, base, { nome: f.nome.trim(), meta_valor: num(f.meta_valor) || '', prazo: f.prazo, emoji: f.emoji, cor: f.cor }));
    salvarFundo(base.id, f.fundo);
    fecharTudo(); render();
  },
  guardar: d => folha(`<h2>Mexer na caixinha</h2><form onsubmit="return false"><label class="f">Valor (R$)</label><input name="v" inputmode="decimal" required>
    <div style="height:14px"></div><div class="grid2"><button class="btn" data-act="guardarOk" data-id="${e(d.id)}" data-n="1">Guardar</button><button class="btn ghost" data-act="guardarOk" data-id="${e(d.id)}" data-n="-1">Tirar</button></div></form>`),
  guardarOk: d => { const c = T('Fin_Caixinhas').find(x => x.id === d.id); const v = num(formDados().v) * +d.n; put('Fin_Caixinhas', Object.assign({}, c, { guardado: Math.round((num(c.guardado) + v) * 100) / 100 })); if (v) setCfg('cx_mov|' + c.id, today()); fecharTudo(); render(); },
  tirarCaixinha: d => folha(`<h2>Excluir caixinha?</h2><button class="btn danger full" data-act="tirarCaixinhaOk" data-id="${e(d.id)}">Excluir</button>`),
  tirarCaixinhaOk: d => { apaga('Fin_Caixinhas', T('Fin_Caixinhas').find(x => x.id === d.id)); fecharTudo(); render(); },

  projFiltro: d => { ST.projFiltro = d.v; render(); },
  modoVer: d => { setCfg('modo|' + d.t, d.v); render(); },
  novoProjeto: d => folhaProjeto(null, d && d.v),
  editProjeto: d => folhaProjeto(T('Projetos').find(p => p.id === d.id)),
  salvarProjeto: d => {
    const f = formDados(); if (!f.nome.trim()) return toast('Dá um nome');
    let modelo = f.modelo || 'branco';
    if (!d.id && modelo === 'novo') { modelo = criarModelo(f); if (!modelo) return; }
    const base = d.id ? T('Projetos').find(p => p.id === d.id) : { id: uid('p'), modelo, na_inicial: true, criado_em: today(), excluido_em: '' };
    const row = Object.assign({}, base, { nome: f.nome.trim(), descricao: f.descricao, icone: f.icone, emoji: f.emoji, cor: f.cor, status: f.status, tipo: f.tipo || base.tipo || 'projeto', lembrete: f.lembrete || '' });
    salvarFundo(row.id, f.fundo);
    if (ACT._capa) { putImg('Projetos', row, 'capa_url', ACT._capa); ACT._capa = null; } else put('Projetos', row);
    fecharTudo(); location.hash = '#/projeto/' + row.id; render(); mudouProjeto(row.id);
  },
  projStatus: d => { const p = T('Projetos').find(x => x.id === d.id); put('Projetos', Object.assign({}, p, { status: d.v })); render(); },
  projCheck: d => { const k = d.d + '|' + d.id + '|dia'; const r = acha('Projetos_Checks', k); put('Projetos_Checks', { data: d.d, projeto_id: d.id, item: 'dia', feito: !(r && B(r.feito)) }); render(); },
  projMes: d => { ST.projMes[d.id] = mesAdd(ST.projMes[d.id] || today().slice(0, 7), +d.n); render(); },
  novoItem: d => folhaItem(d.id, d.v),
  editItem: d => { const i = T('Projetos_Itens').find(x => x.id === d.id); folhaItem(i.projeto_id, i.tipo, i); },
  salvarItem: d => {
    const f = formDados(); if (!f.titulo.trim()) return;
    const base = d.id ? T('Projetos_Itens').find(x => x.id === d.id) : { id: uid('i'), projeto_id: d.p, tipo: d.v, feito: false, data: today(), ordem: T('Projetos_Itens').filter(i => i.projeto_id === d.p).length + 1 };
    put('Projetos_Itens', Object.assign({}, base, { titulo: f.titulo.trim(), conteudo: f.conteudo, prazo: f.prazo })); fecharTudo(); render(); mudouProjeto(base.projeto_id);
  },
  itemFeito: d => { const i = T('Projetos_Itens').find(x => x.id === d.id); put('Projetos_Itens', Object.assign({}, i, { feito: !B(i.feito) })); render(); },
  tirarItem: d => { const i = T('Projetos_Itens').find(x => x.id === d.id); if (!i) return; apaga('Projetos_Itens', i); fecharTudo(); render(); mudouProjeto(i.projeto_id); },
  lixoProjeto: d => { const p = T('Projetos').find(x => x.id === d.id); put('Projetos', Object.assign({}, p, { excluido_em: today() })); location.hash = '#/evolucao/' + (p.tipo === 'meta' ? 'meta' : 'proj'); toast('Foi pra lixeira (30 dias)'); },
  restaurarProjeto: d => { const p = T('Projetos').find(x => x.id === d.id); put('Projetos', Object.assign({}, p, { excluido_em: '' })); render(); toast('Projeto restaurado'); },
  apagarProjeto: d => folha(`<h2>Apagar de vez?</h2><p class="mut">Não dá pra desfazer.</p><button class="btn danger full" data-act="apagarProjetoOk" data-id="${e(d.id)}">Apagar</button>`),
  apagarProjetoOk: d => { apagarProjetoDeVez(T('Projetos').find(x => x.id === d.id)); fecharTudo(); render(); },

  pedirDieta: () => {
    const f = formDados(), d = calcDieta(k => f[k]);
    const txt = `Monte um plano alimentar pra mim. Peso ${f.peso_kg} kg, altura ${emCm(f.altura_cm)} cm, ${f.idade} anos, sexo ${f.sexo === 'M' ? 'masculino' : 'feminino'}, atividade ${f.nivel_atividade}. Quero ${d.obj[3]}. Meta: ${d.meta} kcal, proteína ${f.meta_proteina_g || '-'} g, água ${f.meta_agua_l || '3'} L. Objetivo: ${f.objetivo || '-'}. Alergias: ${f.alergias || 'nenhuma informada'}. Preferências: ${f.preferencias || '-'}.`;
    navigator.clipboard.writeText(txt).then(() => toast('Pedido copiado. Cole no Claude.'), () => folha(`<h2>Copie o pedido</h2><textarea readonly>${e(txt)}</textarea>`));
  },
  salvarPerfil: () => {
    const f = formDados();
    f.altura_cm = emCm(f.altura_cm) || '';
    const d = calcDieta(k => f[k]);
    if (d.seguir && d.meta) f.meta_kcal = d.meta;
    Object.entries(f).forEach(([k, v]) => { if (String(pf(k)) !== String(v)) setPf(k, v); });
    toast('Perfil salvo'); render();
  },
  pesoHoje: () => { const v = num($('#pesoHoje').value); if (!v) return; put('Medidas', { data: today(), peso_kg: v }); setPf('peso_kg', v); const d = calcDieta(pf); if (d.seguir && d.meta) setPf('meta_kcal', d.meta); toast('Peso registrado'); render(); },
  paleta: d => {
    setCfg('paleta', d.v);
    if (PALETAS[d.v]) { const p = PALETAS[d.v]; setCfg('cor_fundo', p[1]); setCfg('cor_principal', p[2]); setCfg('cor_destaque', p[3]); }
    aplicarTema(); render();
  },
  fundo: d => { setCfg('fundo', d.v); aplicarTema(); render(); },
  brilho: d => { setCfg('escurecer_fundo', 100 - d.v); aplicarTema(); render(); },
  salvarConn: () => {
    const url = $('#cUrl').value.trim(), k = $('#cK').value.trim();
    if (url && !/^https:\/\/script\.google(usercontent)?\.com\//.test(url)) return toast('Esse endereço não parece do Apps Script');
    localStorage.setItem(LSC, JSON.stringify({ url, k })); DB.meta.erro = ''; salvar();
    toast('Sincronizando…'); sync().then(() => { toast(DB.meta.erro ? 'Erro: ' + DB.meta.erro : 'Conectado! ✅'); render(); });
  },
  temaFrase: d => {
    if (!d.v) setCfg('frase_temas', '');
    else { const ts = temasEscolhidos(); setCfg('frase_temas', (ts.includes(d.v) ? ts.filter(x => x !== d.v) : ts.concat(d.v)).join(',')); }
    delete DB.meta.frase; salvar(); render();
  },
  barraTog: d => {
    let b = barra().slice();
    if (b.includes(d.id)) b = b.filter(x => x !== d.id);
    else { if (b.length >= MAX_BARRA) return toast('Tire um pra colocar este'); b.push(d.id); }
    setCfg('est|barra', '1'); setCfg('barra', b.join(',') || 'nenhum'); render();
  },
  barraMover: d => { const b = barra().slice(), i = b.indexOf(d.id), j = i + +d.n; if (i < 0 || j < 0 || j >= b.length) return; [b[i], b[j]] = [b[j], b[i]]; setCfg('est|barra', '1'); setCfg('barra', b.join(',')); render(); },
  ctTab: d => { ST.ctTab = d.v; ST.ctSel = null; render(); },
  ctPick: d => { ST.ctSel = { nome: d.n, data: d.d }; render(); },
  ctSim: d => { ST.ctSim = d.v; render(); },
  ctSalvar: () => {
    const s = ST.ctSel; if (!s || !s.nome || !s.data) return toast('Escolha ou crie um evento');
    if (s.data < today()) return toast('Essa data já passou');
    const l = contagens(), id = uid('ct'); l.push({ id, nome: s.nome, data: s.data, sim: ST.ctSim, criado: today() });
    salvarContagens(l); setCfg('w_contagem', id); ST.ctSel = null; toast('Contagem criada ⏳'); location.hash = '#/widgets';
  },
  ctTirar: d => { const l = contagens().filter(x => x.id !== d.id); salvarContagens(l); if (cfg('w_contagem') === d.id) setCfg('w_contagem', l[0] ? l[0].id : ''); render(); },
  copiar: d => { navigator.clipboard.writeText(d.v).then(() => toast('Copiado'), () => folha(`<h2>Copie e cole</h2><textarea readonly>${e(d.v)}</textarea>`)); },
  baixarBackup: () => {
    const blob = new Blob([JSON.stringify({ app: 'M.S', versao: 1, gerado: new Date().toISOString(), dados: DB.t }, null, 1)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `MS-backup-${today()}.json`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
};

/* ---------- campos que salvam sozinhos ---------- */
const ON = {
  ...ASSISTENTE_ON,
  campo: (d, el) => { if (d.t === 'Projetos') mexeu(d.k); const r = acha(d.t, d.k); if (r) put(d.t, Object.assign({}, r, { [d.f]: el.value })); },
  campoNum: (d, el) => { const r = acha(d.t, d.k); if (r) put(d.t, Object.assign({}, r, { [d.f]: el.value.trim() === '' ? '' : num(el.value) })); },
  campoBool: (d, el) => { const r = acha(d.t, d.k); if (r) put(d.t, Object.assign({}, r, { [d.f]: el.checked })); },
  cfg: (d, el) => setCfg(d.f, el.value.trim()),
  cfgR: (d, el) => { setCfg(d.f, el.value.trim()); render(); },
  ctCampo: () => {
    ST.ctSel = { nome: ($('#ctNome') || {}).value ? $('#ctNome').value.trim() : '', data: ($('#ctData') || {}).value || '' };
    const p = $('#ctPrev'); if (p) p.innerHTML = wContagemHtml(Object.assign({ sim: ST.ctSim, criado: today() }, ST.ctSel));
  },
  cor: (d, el) => { setCfg(d.f, el.value); aplicarTema(); },
  escurecer: (d, el) => { setCfg('escurecer_fundo', 100 - el.value); aplicarTema(); const l = el.previousElementSibling; if (l) l.querySelector('span').textContent = el.value + '%'; },
  fotoDoAutor: async (d, el) => { if (!el.files[0]) return; const img = await lerImagem(el.files[0], 700); putImg('Perfil', { campo: 'autor_foto|' + d.v, valor: '' }, 'valor', img); fecharTudo(); render(); },
  fundoFoto: async (d, el) => {
    if (!el.files[0]) return; ACT._fundo = await lerImagem(el.files[0], 1100);
    const g = el.closest('[data-grupo]'), l = el.closest('label');
    g.querySelectorAll('.on').forEach(b => b.classList.remove('on')); l.classList.add('on'); l.style.backgroundImage = `url("${ACT._fundo.data}")`;
    el.closest('form').querySelector('[name=fundo]').value = 'foto';
  },
  fotoPerfil: async (d, el) => { if (!el.files[0]) return; const img = await lerImagem(el.files[0], 600); putImg('Perfil', { campo: 'foto_url', valor: '' }, 'valor', img); render(); },
  novoFundo: async (d, el) => {
    if (!el.files[0]) return; toast('Preparando a foto…');
    const img = await lerImagem(el.files[0], 1600);
    const id = uid('fundo');
    putImg('Fundos', { id, nome: 'Meu fundo', tipo: 'foto', valor: '', ativo: true }, 'valor', img);
    setCfg('fundo', id); aplicarTema(); render();
  },
  capa: async (d, el) => { if (!el.files[0]) return; ACT._capa = await lerImagem(el.files[0], 1200); const p = $('#capaPrev'); if (p) p.innerHTML = `<img src="${ACT._capa.data}" style="width:100%;border-radius:14px;max-height:140px;object-fit:cover">`; },
  restaurar: async (d, el) => {
    if (!el.files[0]) return;
    if (CONTAS.ativo()) return CONTAS.restaurar(await el.files[0].text().catch(() => 'erro:leitura'));
    try {
      const j = JSON.parse(await el.files[0].text()); const dados = j.dados || j; let n = 0;
      Object.keys(KEYS).forEach(t => (dados[t] || []).forEach(r => { put(t, r); n++; }));
      toast(`${n} registros restaurados`); render();
    } catch (err) { toast('Arquivo inválido'); }
  }
};

Object.assign(ACT, EST_ACT, LEMBRETE_ACT, PROJETO_ACT, METAS_ACT, PILAR_ACT, AGENDA_ACT);
Object.assign(ON, LEMBRETE_ON, PROJETO_ON);

// toque no aviso de erro: mostra o motivo e tenta de novo
ACT.atualizarApp = () => MSApp.atualizar(); // quem procura, baixa e instala é o Android
ACT.verErro = () => {
  const c = DB.meta.erro; if (!c) return;
  alert(`Não consegui salvar no servidor.\n${CONTAS.ativo() ? CONTAS.motivo(c) : c}\n(código: ${c})\n\nSeus dados continuam neste celular.`);
  sync();
};
document.addEventListener('click', ev => {
  if (ev.target.closest('.drawer a')) setTimeout(fecharTudo, 0);
  const el = ev.target.closest('[data-act]');
  if (!el) return;
  const fn = ACT[el.dataset.act]; if (!fn) return;
  ev.preventDefault();
  const a = el.dataset.act, id = el.dataset.id;
  if (a === 'projCheck' || a === 'projStatus') mexeu(id);
  else if (a === 'itemFeito' || a === 'editItem') { const it = T('Projetos_Itens').find(x => x.id === id); if (it && a === 'itemFeito') mexeu(it.projeto_id); }
  fn(el.dataset, el, ev);
});
// voltar do seletor de arquivo redesenha a tela antes do "change": o ouvinte vai no próprio campo
document.addEventListener('click', ev => {
  const el = ev.target;
  if (el.type !== 'file' || !el.dataset.on || el.ouvindo) return;
  el.ouvindo = true;
  el.addEventListener('change', e2 => { e2.stopPropagation(); if (ON[el.dataset.on]) ON[el.dataset.on](el.dataset, el, e2); });
});
document.addEventListener('change', ev => { const el = ev.target.closest('[data-on]'); if (el && ON[el.dataset.on]) ON[el.dataset.on](el.dataset, el, ev); });
document.addEventListener('input', ev => { const el = ev.target; if (el.dataset && el.dataset.on === 'escurecer') ON.escurecer(el.dataset, el); });
document.addEventListener('focusout', () => { if (renderPendente && !$('.sheet.show')) setTimeout(() => { if (!document.activeElement || !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { renderPendente = false; render(); } }, 300); });
let segurar;
document.addEventListener('pointerdown', ev => {
  const b = ev.target.closest('.fundos button[data-v^="fundo"]'); if (!b) return;
  segurar = setTimeout(() => folha(`<h2>Apagar este fundo?</h2><button class="btn danger full" data-act="apagarFundo" data-id="${e(b.dataset.v)}">Apagar</button>`), 650);
});
document.addEventListener('pointerup', () => clearTimeout(segurar));
Object.assign(ACT, ROTINA_ACT, RELOGIO_ACT, CONTAS.acoes);
Object.assign(ON, ROTINA_ON, RELOGIO_ON);
ACT.apagarFundo = d => { const f = T('Fundos').find(x => x.id === d.id); if (f) apaga('Fundos', f); if (cfg('fundo') === d.id) setCfg('fundo', 'foto-arvore'); fecharTudo(); aplicarTema(); render(); };

/* ---------- análises ---------- */
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
function barras(itens, opt = {}) {
  // itens: [[rótulo, valor, cor?, valorTexto?]]
  const max = Math.max(1, ...itens.map(i => i[1]));
  return `<div class="gr">${itens.map(([l, v, c, t]) => `<div class="gc"><span class="gv">${t !== undefined ? t : (v ? v : '')}</span><i style="height:${Math.max(v ? 4 : 0, Math.round(v / max * 100))}%;background:${e(c || opt.cor || 'var(--pri)')}"></i><span class="gl">${e(l)}</span></div>`).join('')}</div>`;
}
function linhaBarra(nome, v, tot, cor, dir) {
  return `<div class="hb"><div class="row"><span class="sp">${nome}</span><b class="sm">${dir}</b></div><div class="bar"><i style="width:${pct(v, tot)}%;background:${e(cor)}"></i></div></div>`;
}
const brl0 = v => Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const numero = (v, rot, sub) => `<div class="kpi"><b>${v}</b><span>${rot}</span>${sub ? `<small>${sub}</small>` : ''}</div>`;
function anaTreinos() {
  const R = T('Treino_Registro'), hoje = today(), ts = T('Treinos');
  if (!ts.length) return vazio('Monte seus treinos em Saúde › Treinos pra ver as análises.');
  const dias = new Set(R.filter(r => B(r.feito) || r.feito === '' || r.feito === undefined).map(r => r.data));
  const seg = addDays(hoje, -((parse(hoje).getDay() + 6) % 7));
  const sem = [...Array(8)].map((_, i) => { const ini = addDays(seg, -7 * (7 - i)); let n = 0; for (let k = 0; k < 7; k++) if (dias.has(addDays(ini, k))) n++; return [dm(ini), n]; });
  let prev = 0, fz = 0;
  for (let i = 0; i < 30; i++) { const d = addDays(hoje, -i); if (treinoDoDia(d)) { if (d === hoje && !dias.has(d)) continue; prev++; if (dias.has(d)) fz++; } }
  const mes = hoje.slice(0, 7), noMes = [...dias].filter(d => d.slice(0, 7) === mes).length;
  let seqT = 0; { let d = dias.has(hoje) ? hoje : addDays(hoje, -1); for (let i = 0; i < 400; i++) { if (treinoDoDia(d)) { if (dias.has(d)) seqT++; else break; } d = addDays(d, -1); } }
  const porTreino = {}; const vistos = new Set();
  R.forEach(r => { const k = r.data + '|' + r.treino_id; if (!vistos.has(k)) { vistos.add(k); porTreino[r.treino_id] = (porTreino[r.treino_id] || 0) + 1; } });
  const lista = Object.entries(porTreino).map(([id, n]) => [ts.find(t => t.id === id), n]).filter(x => x[0]).sort((a, b) => b[1] - a[1]);
  const totT = lista.reduce((s, x) => s + x[1], 0);
  return `<div class="kpis">${numero(noMes, 'treinos em ' + MESES[+mes.slice(5) - 1])}${numero(pct(fz, prev) + '%', 'constância 30 dias', `${fz} de ${prev} dias de treino`)}${numero(seqT, 'treinos seguidos')}</div>
  <div class="lbl">Treinos por semana</div><div class="card">${barras(sem)}</div>
  <div class="lbl">Mais feitos</div><div class="card">${lista.length ? lista.map(([t, n]) => linhaBarra(e(t.nome), n, totT, t.cor || corDe(t.id), n + (n === 1 ? ' vez' : ' vezes'))).join('') : '<div class="sm mut">Nenhum treino registrado ainda.</div>'}</div>`;
}
function anaMetas() {
  const ps = projetosVivos();
  if (!ps.length) return vazio('Crie projetos ou metas em Evolução pra ver as análises.');
  const hoje = today(), I = T('Projetos_Itens'), C = T('Projetos_Checks');
  const info = p => {
    const its = I.filter(i => i.projeto_id === p.id && ehEtapa(i)), f = its.filter(i => B(i.feito)).length;
    const cks = C.filter(c => c.projeto_id === p.id && B(c.feito)).map(c => c.data).sort();
    const ult = cks.length ? cks[cks.length - 1] : '';
    let seq = 0; { const chk = d => cks.includes(d); let d = chk(hoje) ? hoje : addDays(hoje, -1); while (chk(d) && seq < 2000) { seq++; d = addDays(d, -1); } }
    return { p, tot: its.length, f, ult, seq, parado: statusDe(p) === 'ativo' && p.modelo === 'desafio' && (!ult || diasAte(ult) < -7) };
  };
  const L = ps.map(info);
  const ativos = L.filter(x => statusDe(x.p) === 'ativo'), parados = L.filter(x => x.parado || statusDe(x.p) === 'pausado');
  const card = x => { const c = x.p.cor || corDe(x.p.id);
    const dir = x.p.modelo === 'desafio' ? `${x.seq} seguidos` : x.tot ? `${x.f} de ${x.tot}` : STATUS[statusDe(x.p)];
    return linhaBarra(`${e(x.p.emoji || '')} ${e(x.p.nome)}<span class="xs mut"> · ${(x.p.tipo || 'projeto') === 'meta' ? 'meta' : 'projeto'}${x.ult ? ' · último check ' + dm(x.ult) : ''}</span>`, x.p.modelo === 'desafio' ? Math.min(30, x.seq) : x.f, x.p.modelo === 'desafio' ? 30 : x.tot, c, dir); };
  return `<div class="kpis">${numero(ativos.length, 'ativos')}${numero(L.filter(x => statusDe(x.p) === 'pausado').length, 'pausados')}${numero(L.filter(x => x.parado).length, 'sem check há 7 dias')}</div>
  <div class="lbl">Andamento</div><div class="card">${L.filter(x => !parados.includes(x)).map(card).join('') || '<div class="sm mut">Nada andando agora.</div>'}</div>
  ${parados.length ? `<div class="lbl">Parados</div><div class="card">${parados.map(card).join('')}<p class="xs mut" style="margin:10px 0 0">Pausados, ou desafios sem check há mais de uma semana.</p></div>` : ''}`;
}
const PERIODOS = [['dia', 'Dia'], ['semana', 'Semana'], ['mes', 'Mês'], ['tri', 'Trimestre'], ['sem', 'Semestre'], ['ano', 'Ano']];
function diasDoPeriodo(p) {
  const hoje = today(), d = parse(hoje), y = d.getFullYear(), m = d.getMonth();
  let ini = hoje;
  if (p === 'semana') ini = addDays(hoje, -((d.getDay() + 6) % 7));
  if (p === 'mes') ini = ymd(new Date(y, m, 1));
  if (p === 'tri') ini = ymd(new Date(y, m - m % 3, 1));
  if (p === 'sem') ini = ymd(new Date(y, m < 6 ? 0 : 6, 1));
  if (p === 'ano') ini = ymd(new Date(y, 0, 1));
  const out = []; for (let x = ini; x <= hoje; x = addDays(x, 1)) out.push(x);
  return out;
}
const plural = (n, um, varios) => n + ' ' + (n === 1 ? um : varios);
const rosca = (p, sub) => `<div class="card anel-card"><div class="anel" style="background:conic-gradient(var(--pri) 0 ${p}%,rgba(255,255,255,.07) ${p}% 100%)"><div><b>${p}%</b><span>cumprido</span></div></div><div class="sm mut">${sub}</div></div>`;
function linhasHab(dias) {
  const reg = T('Habitos_Registro');
  return habitosAtivos().map(h => {
    const datas = reg.filter(r => r.habito_id === h.id && B(r.feito)).map(r => String(r.data)).sort();
    let ini = String(h.criado_em || '').slice(0, 10) || datas[0] || today(); if (datas[0] && datas[0] < ini) ini = datas[0];
    let plan = 0, fz = 0, imp = 0;
    const n = porSemana(h);
    if (n) { // em cada semana o planejado é no máximo n vezes
      const sems = {};
      dias.filter(d => d >= ini).forEach(d => (sems[semanaDe(d)[0]] = sems[semanaDe(d)[0]] || []).push(d));
      Object.values(sems).forEach(ds => {
        const p = Math.min(n, ds.length), f = Math.min(p, ds.filter(d => feito(h.id, d)).length);
        plan += p; fz += f; imp += Math.min(p - f, ds.filter(d => !feito(h.id, d) && imprevisto(h.id, d)).length);
      });
    } else dias.forEach(d => { if (d < ini) return; const ok = feito(h.id, d); if (!doDia(h, d) && !ok) return; plan++; if (ok) fz++; else if (imprevisto(h.id, d)) imp++; });
    return { h, plan, fz, imp };
  }).sort((a, b) => b.fz - a.fz);
}
const somaPlano = l => ({ plan: l.reduce((t, x) => t + x.plan, 0), fz: l.reduce((t, x) => t + x.fz, 0) });
const contaHab = dias => somaPlano(linhasHab(dias));
function anaHab(dias) {
  if (!habitosAtivos().length) return vazio('Crie hábitos em Evolução pra ver as análises.');
  const linhas = linhasHab(dias);
  const plan = linhas.reduce((t, x) => t + x.plan, 0), fz = linhas.reduce((t, x) => t + x.fz, 0);
  return rosca(pct(fz, plan), `${fz} de ${plural(plan, 'marcação', 'marcações')}`) + `<div class="lbl">Mais praticados</div><div class="card">${linhas.map(x => {
    const p = pct(x.fz, x.plan), q = Math.min(100 - p, pct(x.imp, x.plan));
    return `<div class="hb"><div class="row"><span class="sp">${e(x.h.emoji || '')} ${e(x.h.nome)}</span><b class="sm">${plural(x.fz, 'dia', 'dias')}</b></div>
    <div class="stk"><i style="width:${p}%;background:${e(x.h.cor || corDe(x.h.id))}"></i><i style="width:${q}%;background:#8E8A86"></i></div>
    <div class="xs mut" style="margin-top:6px">${p}% feito · ${q}% imprevisto</div></div>`; }).join('')}</div>`;
}
function contaSaude(dias) {
  const TR = T('Treino_Registro'), RR = T('Refeicoes_Registro');
  const plano = T('Refeicoes_Plano').filter(r => B(r.ativo) || r.ativo === '');
  const treinou = new Set(TR.map(r => String(r.data)));
  const comeu = RR.filter(r => B(r.feito) && !B(r.fora_do_plano) && r.refeicao_id !== 'agua');
  const iniT = [...treinou].sort()[0] || today(), iniR = comeu.map(r => String(r.data)).sort()[0] || today();
  const ids = new Set(plano.map(r => r.id));
  let plan = 0, fz = 0;
  dias.forEach(d => {
    if (d >= iniT && treinoDoDia(d)) { plan++; if (treinou.has(d)) fz++; }
    if (d >= iniR) { plan += plano.length; fz += comeu.filter(r => String(r.data) === d && ids.has(r.refeicao_id)).length; }
  });
  return { plan, fz };
}
function anaSaude(dias) {
  const TR = T('Treino_Registro'), RR = T('Refeicoes_Registro');
  const plano = T('Refeicoes_Plano').filter(r => B(r.ativo) || r.ativo === '');
  const comeu = RR.filter(r => B(r.feito) && !B(r.fora_do_plano) && r.refeicao_id !== 'agua');
  const no = new Set(dias), { plan, fz } = contaSaude(dias);
  const M = [['Proteína', '#FF4D5E', r => num((T('Refeicoes_Plano').find(x => x.id === r.refeicao_id) || {}).proteina_g)], ['Carboidrato', '#FFB703', r => num(macro(r.refeicao_id).c)], ['Gordura', '#3A86FF', r => num(macro(r.refeicao_id).g)]].map(([nome, cor, g]) => {
    const rs = comeu.filter(r => no.has(String(r.data)) && g(r) > 0);
    return { nome, cor, g: rs.reduce((t, r) => t + g(r), 0), dias: new Set(rs.map(r => String(r.data))).size };
  });
  const tot = M.reduce((t, m) => t + m.g, 0);
  let ang = 0; const fatias = M.map(m => { const a = ang; ang += tot ? m.g / tot * 100 : 0; return `${m.cor} ${a}% ${ang}%`; }).join(',');
  return rosca(pct(fz, plan), `${fz} de ${plan} entre treinos e refeições`) + `<div class="lbl">O que você mais consome</div><div class="card">${tot ? `<div class="pizza" style="background:conic-gradient(${fatias})"></div>
    ${M.slice().sort((a, b) => b.g - a.g).map(m => `<div class="row sm" style="margin-top:10px"><i class="pt" style="background:${m.cor}"></i><span class="sp">${m.nome}</span><span class="mut">${plural(m.dias, 'dia', 'dias')}</span><b>${pct(m.g, tot)}%</b></div>`).join('')}`
    : '<div class="sm mut">Marque as refeições do plano, com proteína, carboidrato e gordura, pra ver o gráfico.</div>'}</div>` + (T('Treinos').length ? `<div class="lbl">Treinos</div>${anaTreinos()}` : '');
}
// dias em que algum projeto ou meta andou
function diasMexidos(dias) {
  const ps = projetosVivos(), no = new Set(dias), d = new Set();
  T('Projetos_Checks').filter(c => B(c.feito) && no.has(String(c.data)) && ps.some(p => p.id === c.projeto_id)).forEach(c => d.add(String(c.data)));
  dias.forEach(x => { if (ps.some(p => cfg('mex|' + x + '|' + p.id))) d.add(x); });
  return d.size;
}
function anaEvo(dias) {
  const ps = projetosVivos();
  if (!ps.length) return vazio('Crie projetos ou metas em Evolução pra ver as análises.');
  const its = T('Projetos_Itens').filter(i => ehEtapa(i) && ps.some(p => p.id === i.projeto_id)), f = its.filter(i => B(i.feito)).length;
  const no = new Set(dias);
  const L = ps.map(p => {
    const d = new Set(T('Projetos_Checks').filter(c => c.projeto_id === p.id && B(c.feito) && no.has(String(c.data))).map(c => String(c.data)));
    dias.forEach(x => { if (cfg('mex|' + x + '|' + p.id)) d.add(x); });
    return { p, n: d.size };
  }).filter(x => x.n).sort((a, b) => b.n - a.n);
  return rosca(pct(f, its.length), `${f} de ${plural(its.length, 'etapa', 'etapas')} no total`) + `<div class="lbl">Em que você mais mexeu</div><div class="card">${L.length ? L.map(x => linhaBarra(`${e(x.p.emoji || '')} ${e(x.p.nome)}`, x.n, dias.length, x.p.cor || corDe(x.p.id), plural(x.n, 'dia', 'dias'))).join('') : '<div class="sm mut">Nada registrado nesse período.</div>'}</div>` + `<div class="lbl">Andamento</div>${anaMetas()}`;
}
function anaImprevistos(dias) {
  const no = new Set(dias), datas = new Set(), cats = {};
  T('Config').forEach(r => { const [k, d] = String(r.chave).split('|'); if (k !== 'imp' || !no.has(d)) return; const v = lerJson(r.valor, null); if (!v) return; datas.add(d); const n = v.t + ' · ' + v.c; (cats[n] = cats[n] || new Set()).add(d); });
  return `<div class="lbl">Imprevistos</div><div class="card"><b>${plural(datas.size, 'dia', 'dias')} com imprevisto</b>${Object.entries(cats).sort((a, b) => b[1].size - a[1].size).map(([n, d]) => `<div class="row sm" style="margin-top:8px"><span class="sp">${e(n)}</span><span class="mut">${plural(d.size, 'dia', 'dias')}</span></div>`).join('')}</div>`;
}
function vAnalises(aba) {
  aba = ['hab', 'saude', 'rot', 'evo', 'fin'].includes(aba) ? aba : (ST.anaAba || 'hab'); ST.anaAba = aba;
  const per = ST.anaPer || 'mes', dias = diasDoPeriodo(per), modoAno = ST.anaAno || 'mes', porMes = per === 'ano' && modoAno === 'mes';
  const tabs = `<div class="tabs cinco">${[['hab', 'Hábitos'], ['saude', 'Saúde'], ['rot', 'Rotina'], ['evo', 'Evolução'], ['fin', 'Finanças']].map(([id, n]) => `<a href="#/analises/${id}" class="${aba === id ? 'on' : ''}">${n}</a>`).join('')}</div>`;
  const chips = `<div class="pers">${PERIODOS.map(([id, n]) => `<button class="chip ${per === id ? 'on' : ''}" data-act="anaPer" data-v="${id}">${n}</button>`).join('')}</div>`
    + (per === 'ano' ? `<div class="chips anomodo">${[['ano', 'Por ano'], ['mes', 'Por mês']].map(([id, n]) => `<button class="chip ${modoAno === id ? 'on' : ''}" data-act="anaAno" data-v="${id}">${n}</button>`).join('')}</div>` : '');
  const detalhe = aba === 'fin' ? '' : { hab: anaHab, saude: anaSaude, rot: anaRotina, evo: anaEvo }[aba](dias) + anaImprevistos(dias);
  const corpo = aba === 'fin' ? anaFinancas(per, modoAno) : porMes ? porMesDoAno(aba) + `<div class="pormes">${detalhe}</div>` : detalhe;
  return topo('Análises') + tabs + chips + corpo + '<div style="height:16px"></div>';
}

/* ---------- roteador ---------- */
const VIEWS = { sugerido: vSugerido, inicio: vInicio, saude: vSaude, aparelhos: vAparelhos, habito: vHabito, treino: vTreino, treinar: vTreinar, exercicios: vBiblioteca, financas: vFinancas, categorias: vCategorias, cartoes: vCartoes, contas: vContas, caixinhas: vCaixinhas, evolucao: vEvolucao, projetos: () => vEvolucao('proj'), projeto: vProjeto, processo: vProcesso, organizacao: vOrganizacao, widgets: vWidgets, contagem: vContagem, analises: vAnalises, lixeira: vLixeira, perfil: vPerfil, aparencia: vAparencia, config: vConfig, backup: vBackup, ajuda: vAjuda, estudos: vEstudos, usuarios: () => CONTAS.vUsuarios(), liberacoes: () => CONTAS.vLiberacoes(), pagamento: () => CONTAS.vPagamento(), pedidos: vPedidos, aula: vAula, nota: vNota };
const MODO = new URLSearchParams(location.search).get('w'), WID = new URLSearchParams(location.search).get('id') || '';
function render() {
  const app = $('#app');
  if (MODO) { app.innerHTML = widget(MODO, WID); hidratar(); statusSync(); return; }
  const [r, a, b] = location.hash.replace(/^#\/?/, '').split('/');
  const v = VIEWS[r] || vInicio;
  const porta = CONTAS.portao(); document.body.classList.toggle('fora', !!porta);
  if (porta) { app.innerHTML = porta; statusSync(); return; }
  const pid = a ? decodeURIComponent(a) : a;
  app.innerHTML = ultimaTela = v(pid, b);
  const nav = document.querySelector('body > nav.bn'); const html = navBar(VIEWS[r] ? location.hash.replace(/^#\/?/, '') : 'inicio');
  if (nav) nav.outerHTML = html; else document.body.insertAdjacentHTML('beforeend', html);
  pintaDieta(); hidratar(); statusSync(); ajustaRosca(); estAoDesenhar(r); limitar7(); caber();
}
/* palavra sem fim (link colado, e-mail, nome sem espaço): só essa coluna encolhe e quebra no meio */
function semFim(el) {
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode());) if (/\S{19}/.test(n.data)) return true;
  return false;
}
function caber() {
  for (const el of $$('#app .sp,#app .lg,#app .catl>*,#app .chip,#app .sum3>*')) if (semFim(el)) el.classList.add('longa');
  // os três valores lado a lado: a letra diminui até caber; se nem assim, um embaixo do outro
  for (const g of $$('#app .sum3')) {
    const bs = [...g.querySelectorAll('b')], sobra = () => g.scrollWidth > g.clientWidth + 1;
    g.classList.remove('empilha'); bs.forEach(b => b.style.fontSize = '');
    if (!bs.length || !sobra()) continue;
    let t = parseFloat(getComputedStyle(bs[0]).fontSize);
    while (t > 11 && sobra()) { t -= .5; bs.forEach(b => b.style.fontSize = t + 'px'); }
    if (sobra()) { g.classList.add('empilha'); bs.forEach(b => b.style.fontSize = ''); }
  }
}
let caberDepois = 0;
addEventListener('resize', () => { clearTimeout(caberDepois); caberDepois = setTimeout(caber, 150); });
if (document.fonts) document.fonts.ready.then(caber);
/* transição: o conteúdo entra do lado do atalho tocado e a onda da barra corre até ele */
let trocaFim = 0, trocaLimpa = 0;
const ondaMeio = () => { const o = document.querySelector('body > nav.bn .onda'); if (!o) return null; const r = o.getBoundingClientRect(); return r.width ? r.left + r.width / 2 : null; };
let telaAntes = '';
function trocarTela() {
  const app = $('#app'), antes = ondaMeio(), aula = /^#\/(aula|nota)\//.test(location.hash);
  const calma = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // trocando só a aba de dentro (Treinos › Rotina), a caixa das abas fica parada
  const area = location.hash.split('/')[1] || 'inicio', mesmaArea = area === telaAntes; telaAntes = area;
  render(); window.scrollTo(0, 0);
  // a classe vai em cada bloco desta vez: se a tela for redesenhada no meio (chegou dado do servidor), não anima de novo
  let i = 0;
  if (!aula && !calma) for (const el of app.children) if (!el.matches('.top,.fab,.est-pop,.est-confete,#estduvida,.est-marcao,.baixar-app') && !(mesmaArea && el.matches('.tabs'))) {
    el.style.setProperty('--i', Math.min(i++, 7)); el.classList.add('entra');
  }
  const depois = ondaMeio(), dx = antes !== null && depois !== null ? antes - depois : 0;
  if (Math.abs(dx) >= 1 && !calma) {
    const nav = document.querySelector('body > nav.bn');
    nav.classList.add('troca');
    nav.querySelector('.onda').animate([{ transform: `translateX(${dx}px)` }, { transform: 'none' }], { duration: 340, easing: 'cubic-bezier(.3,.75,.25,1)' });
  }
  trocaFim = Date.now() + 720;
  clearTimeout(trocaLimpa); trocaLimpa = setTimeout(() => $$('#app>.entra').forEach(x => x.classList.remove('entra')), 720);
}
/* ---------- início ---------- */
(function iniciar() {
  const hp = new URLSearchParams(location.hash.slice(1));
  if (hp.get('u') && hp.get('k')) { localStorage.setItem(LSC, JSON.stringify({ url: hp.get('u'), k: hp.get('k') })); history.replaceState(null, '', location.pathname + location.search); }
  if (MODO) document.body.classList.add('widget');
  manutencao();
  // o "+" do widget da rotina abre o app já no item novo
  const novoItem = location.hash === '#/saude/rotina/novo';
  if (novoItem) history.replaceState(null, '', '#/saude/rotina');
  render();
  if (novoItem && !CONTAS.portao()) folhaRotina(null);
  // pop-up do dia de revisão: pra quem tem o Modo caveira, assim que entra no app
  if (!MODO && !CONTAS.portao() && (meuCaveira() || {}).id && diaRevisao(today()) && !cfg('rev_visto|' + today())) popRevisao();
  window.addEventListener('hashchange', () => { if (location.hash === '#/saude/rotina/novo') { history.replaceState(null, '', '#/saude/rotina'); render(); folhaRotina(null); return; } fecharTudo(); if (location.hash === '#/usuarios' || location.hash === '#/liberacoes') CONTAS.recarregarUsuarios(); if (location.hash === '#/pagamento') CONTAS.sync(); if (!location.hash.startsWith('#/treinar')) { clearInterval(timerTA); if (TA && TA.fim) TA = null; } trocarTela(); });
  window.addEventListener('online', () => sync());
  window.addEventListener('offline', statusSync);
  window.addEventListener('scroll', () => document.body.classList.toggle('rolou', window.scrollY > 8), { passive: true });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { sync(); redesenhar(); } });
  setInterval(sync, MODO ? 60000 : 5 * 60000);
  sync();
  if ('serviceWorker' in navigator && !window.MSApp && !/^file:/.test(location.protocol)) {
    // quando chega versão nova do app, recarrega sozinho uma vez
    if (navigator.serviceWorker.controller) { let foi = false; navigator.serviceWorker.addEventListener('controllerchange', () => { if (!foi) { foi = true; location.reload(); } }); }
    navigator.serviceWorker.register('sw.js').catch(() => { });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) navigator.serviceWorker.getRegistration().then(r => r && r.update()).catch(() => { }); });
  }
})();
