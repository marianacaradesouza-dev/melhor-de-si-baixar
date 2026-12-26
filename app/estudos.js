'use strict';
/* =========================================================
   Estudos: trilha, aulas, revisão, anotações e ícone secreto.
   Usa as funções do app.js (cfg, setCfg, topo, render…).
   O progresso fica na tabela Config, então sincroniza junto.
   ========================================================= */

const LIVRO = 'M12 6c-2-1.5-5-2-9-1.5v14c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5v-14c-4-.5-7 0-9 1.5zM12 6v14';
const svgLivro = (t = 24) => `<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="${LIVRO}"/></svg>`;
const NIVEIS = [['basico', 'Básico'], ['inter', 'Intermediário'], ['avancado', 'Avançado']];
const TONS = { 1: ['#2F5C45', '#8FCB76', '#1C3A33'], 2: ['#2A3050', '#8890C4', '#111833'], 3: ['#3A6340', '#9BC274', '#1F3B2A'], 4: ['#2B3348', '#8A93B5', '#141A2B'],
  5: ['#4A5266', '#B4BED2', '#262C3A'], 6: ['#232B4C', '#7F8AC9', '#0F1430'], 7: ['#3A3342', '#B08A5A', '#17141B'], 8: ['#5B3F30', '#E49A6B', '#2E1F22'], 9: ['#3C5546', '#C9C2D8', '#24202E'], 10: ['#3A2A5E', '#FFD166', '#150F2B'] };
const FRASES_ACERTO = ['Parabéns, você acertou!', 'Está indo melhor do que o esperado!', 'Mandou muito bem!', 'Acertou em cheio!'];

/* ---------- progresso ---------- */
// sessões 101 em diante são do curso de Primeiros Socorros (estudos-ps.js)
const ehPS = s => s > 100;
const psDaChave = k => +String(k).split('.')[0] > 100;
const ehRev = id => id === 'rev' || id === 'revps';
const sessaoDe = s => ehPS(s) ? PS_SESSOES[s - 101] : CURSO_SESSOES[s - 1];
const numSessao = s => ehPS(s) ? s - 100 : s;
const aulasNa = s => sessaoDe(s).total || sessaoDe(s).aulas.length;
const TOTAL_AULAS = CURSO_SESSOES.reduce((n, _, i) => n + aulasNa(i + 1), 0);
const aulaFeita = (s, l) => B(cfg(`est|aula|${s}.${l}`));
const feitasNa = s => [...Array(aulasNa(s))].filter((_, i) => aulaFeita(s, i + 1)).length;
const temasFeitos = () => [101, 102, 103, 104, 105, 106].every(s => feitasNa(s) === aulasNa(s));
const sessaoLiberada = s => s === 107 ? soDev() || temasFeitos() : s === 108 ? soDev() || aulaFeita(107, 1) : ehPS(s) || soDev() || s === 1 || (feitasNa(s - 1) === aulasNa(s - 1));
const aulaLiberada = (s, l) => sessaoLiberada(s) && (ehPS(s) || soDev() || l === 1 || aulaFeita(s, l - 1));
const psTotal = () => PS_SESSOES.reduce((n, x) => n + x.aulas.length, 0);
const psFeitas = () => PS_SESSOES.reduce((n, _, i) => n + feitasNa(i + 101), 0);
const totalFeitas = () => CURSO_SESSOES.reduce((n, _, i) => n + feitasNa(i + 1), 0);
const cursoCompleto = () => totalFeitas() === TOTAL_AULAS;
const xp = () => CURSO_SESSOES.reduce((n, _, i) => {
  const s = i + 1; return n + feitasNa(s) * 10 + (aulaFeita(s, aulasNa(s)) ? 40 : 0);
}, 0);
function diasSeguidos() {
  const tem = d => B(cfg('est|dia|' + d));
  let d = today(), n = 0;
  if (!tem(d)) d = addDays(d, -1);
  while (tem(d) && n < 999) { n++; d = addDays(d, -1); }
  return n;
}
const cartaDe = k => { const [s, l, i] = k.split('.'); return (CURSO_AULAS[s + '.' + l] || [])[+i]; };
const paraRevisar = (ps = false) => T('Config').filter(r => String(r.chave).startsWith('est|rev|') && B(r.valor)).map(r => String(r.chave).slice(8)).filter(k => cartaDe(k) && psDaChave(k) === ps).sort();
const temas = () => lerJson(cfg('est|temas'), []);
const notasDe = est => T('Config').filter(r => String(r.chave).startsWith('nota|')).map(r => Object.assign({ id: String(r.chave).slice(5) }, lerJson(r.valor, {}))).filter(n => n.e === est).sort((a, b) => String(b.a).localeCompare(String(a.a)));

/* ---------- pedidos de curso ---------- */
const svgLamparina = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.800 9c-1.600-.9-1.600-2.700 0-5.500 1.900 2.500 1.900 4.500 0 5.500ZM6.500 13.500h10c0 2.800-2.300 4.500-5 4.500s-5-1.700-5-4.500ZM7 14.500C4.800 14 3.500 12.800 3 11c1.800.3 3.400 1 4.700 2.500M16.300 14c1.500-1.800 4.700-1.700 4.700.3s-2.500 2.900-5.500 2.200M9.500 13.500c0-1.300.9-2.200 2-2.200s2 .9 2 2.200M11.500 11.300V10M11.500 18v2.500M8.500 21h6"/></svg>';
const pedidos = () => T('Config').filter(r => String(r.chave).startsWith('ped|') && r.valor).map(r => Object.assign({ id: String(r.chave).slice(4) }, lerJson(r.valor, {}))).sort((a, b) => a.ok - b.ok || String(b.a).localeCompare(String(a.a)));
// o mesmo curso escrito de jeitos diferentes conta junto
const chaveCurso = n => String(n || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/\s+/g, ' ');
function cursosLocais() {
  const g = new Map();
  pedidos().forEach(p => {
    const k = chaveCurso(p.nome), c = g.get(k) || { chave: k, nome: p.nome, pessoas: 1, niveis: [], ultimo: '', ok: true };
    if (p.nivel && !c.niveis.includes(p.nivel)) c.niveis.push(p.nivel);
    if (String(p.a) > c.ultimo) c.ultimo = String(p.a);
    c.ok = c.ok && !!p.ok; g.set(k, c);
  });
  return [...g.values()].sort((a, b) => a.ok - b.ok || b.ultimo.localeCompare(a.ultimo));
}
// no app com contas a lista vem do servidor (soma os pedidos de todo mundo)
const cursosServidor = () => typeof CONTAS !== 'undefined' && CONTAS.cursos ? CONTAS.cursos() : null;
function vPedidos() {
  const s = cursosServidor(), l = s && s.lista ? s.lista : cursosLocais();
  const nivel = n => (NIVEIS.find(x => x[0] === n) || ['', ''])[1];
  const card = p => `<div class="card ped ${p.ok ? 'ok' : ''}"><div class="row"><div class="sp"><b class="disp">${e(p.nome)}</b><div class="xs mut">${(p.niveis || []).map(nivel).filter(Boolean).join(', ')} · último pedido em ${String(p.ultimo).slice(0, 10).split('-').reverse().join('/')}</div></div><span class="badge">${p.ok ? 'Chegou' : 'Pendente'}</span></div>
    <div class="quantos"><b>${p.pessoas}</b> ${p.pessoas === 1 ? 'pessoa pediu' : 'pessoas pediram'}</div>
    <div class="row" style="margin-top:12px"><button class="btn sm ghost sp" data-act="pedFeito" data-v="${e(p.chave)}">${p.ok ? 'Voltar pra pendente' : 'Já chegou ✓'}</button><button class="btn sm ghost" data-act="pedApagar" data-v="${e(p.chave)}">Apagar</button></div></div>`;
  return topo('Pedidos', { voltar: true }) + `<p class="mut sm">Cursos pedidos pelos usuários.</p>${s && s.aviso ? `<p class="xs mut">${e(s.aviso)}</p>` : ''}`
    + (l.length ? l.map(card).join('') : `<div class="card empty pedok">${svgLamparina}<div>${s && s.carregando ? 'Carregando…' : 'Nenhum pedido ainda.'}</div></div>`)
    + '<a class="btn full" href="#/estudos">+ Pedir um curso</a>';
}
const pedidosDoCurso = chave => pedidos().filter(p => chaveCurso(p.nome) === chave);

/* ---------- telas ---------- */
const barraProg = (p, cor) => `<div class="bar" style="margin-top:10px"><i style="width:${p}%;background:${cor}"></i></div>`;

function vEstudos(a, b) {
  if (a === 'carta') return vCarta();
  if (a === 'inv') return vCurso(b);
  if (a === 'ps') return vPS(b);
  if (a) return vTema(a);
  const feitas = totalFeitas();
  return topo('Estudos') + `
  <div class="lbl">Minhas linhas de estudo</div>
  <a class="card est-curso" href="#/estudos/inv" style="display:block">${estMarca('inv')}
    <div class="row"><b class="disp sp" style="font-size:18px">Investimentos</b><span class="sm mut">Do básico ao mestre</span></div>
    ${barraProg(Math.round(feitas / TOTAL_AULAS * 100), '#7FD8B0')}<div class="sm mut" style="margin-top:8px">${feitas} de ${TOTAL_AULAS} aulas · ${xp()} XP</div></a>
  <a class="card est-curso" href="#/estudos/ps" style="display:block">${estMarca('ps')}
    <div class="row"><img class="est-cicone" src="icon-enf-192.png" alt="Caveira com chapéu de enfermeira"><div class="sp"><b class="disp" style="font-size:18px">Primeiros Socorros</b><div class="sm mut">Pra salvar uma vida</div></div></div>
    ${barraProg(Math.round(psFeitas() / psTotal() * 100), '#E07A88')}<div class="sm mut" style="margin-top:8px">${psFeitas()} de ${psTotal()} aulas</div></a>
  ${temas().map(t => `<a class="card row est-curso" href="#/estudos/${e(t.id)}" style="display:flex">${estMarca('outro')}<b class="disp sp" style="font-size:18px">${e(t.nome)}</b><span class="sm mut">${(NIVEIS.find(n => n[0] === t.nivel) || ['', ''])[1]}</span></a>`).join('')}
  <div class="lbl">Pedir um curso novo ${CONTAS.ehDev() ? '<a href="#/pedidos">ver pedidos →</a>' : ''}</div>
  <div class="card"><form id="estNovo" onsubmit="return false">
    <label class="f" style="margin-top:0">O que você quer estudar?</label><input name="nome" placeholder="Ex.: Inglês" maxlength="40">
    <label class="f">Qual é o seu nível?</label>${picks('nivel', NIVEIS, 'basico')}
    <div style="height:14px"></div><button class="btn full" data-act="estPedir">Pedir curso</button></form></div>`;
}

const abasEstudo = aba => `<div class="tabs">${[['trilha', 'Trilha'], ['rev', 'Revisão'], ['notas', 'Anotações']].map(([id, n]) => `<a href="#/estudos/inv/${id}" class="${aba === id ? 'on' : ''}">${n}${id === 'rev' && paraRevisar().length ? ` (${paraRevisar().length})` : ''}</a>`).join('')}</div>`;

function vCurso(aba) {
  aba = ['trilha', 'rev', 'notas'].includes(aba) ? aba : (ST.estAba || 'trilha'); ST.estAba = aba;
  const d = diasSeguidos();
  let corpo = '';
  if (aba === 'trilha') corpo = vTrilha();
  if (aba === 'rev') {
    const p = paraRevisar();
    corpo = p.length ? `<p class="mut sm">As perguntas que você errou ficam aqui até acertar.</p>
      <button class="btn full" data-act="estIr" data-v="aula/rev">Revisar ${p.length === 1 ? '1 pergunta' : p.length + ' perguntas'}</button>
      <div class="card list" style="margin-top:14px">${p.map(k => { const [s, l] = k.split('.'); return `<div class="li"><div class="sp"><b class="sm">${e(cartaDe(k)[1])}</b><div class="xs mut">${e(CURSO_SESSOES[s - 1].aulas[l - 1])}</div></div></div>`; }).join('')}</div>`
      : '<div class="card empty">Nada pra revisar. Quando errar uma pergunta, ela aparece aqui.</div>';
  }
  if (aba === 'notas') corpo = listaNotas('inv');
  return estMarca('inv', 'est-marcao') + topo('Investimentos', { voltar: true }) + `<div class="row sm" style="justify-content:flex-end;color:var(--acc);font-weight:700;margin-bottom:8px">${xp()} XP · ${d === 1 ? '1 dia' : d + ' dias'} seguidos</div>` + abasEstudo(aba) + corpo;
}

const svgCadeado = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>';
const svgCena = k => `<svg class="est-mini" viewBox="0 0 180 124" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${CURSO_ARTE.cenas[k - 1]}</svg>`;

function painelSessao(s) {
  const info = CURSO_SESSOES[s - 1], arte = CURSO_ARTE.trilhas[s - 1];
  if (!arte || !info.aulas) return `<div class="est-painel">${svgCena(s)}<p class="sm mut" style="text-align:center">As aulas desta sessão chegam numa próxima atualização.</p></div>`;
  const nos = info.aulas.map((nome, i) => {
    const l = i + 1, pronta = !!CURSO_AULAS[s + '.' + l];
    const est = aulaFeita(s, l) ? 'ok' : aulaLiberada(s, l) && pronta ? 'now' : 'off';
    return `<button class="est-no ${est}" data-act="estNo" data-s="${s}" data-l="${l}" style="left:${CURSO_ARTE.xs[i] / 3.9}%;top:${arte.ys[i] / arte.h * 100}%;animation-delay:${.2 + i * .06}s" aria-label="${e(nome)}"><i>${est === 'ok' ? '✓' : est === 'now' ? '▶' : l}</i><span>${e(nome)}</span></button>`;
  }).join('');
  const aviso = CURSO_AULAS[s + '.1'] ? '' : '<p class="sm mut" style="text-align:center">As aulas desta sessão chegam numa próxima atualização.</p>';
  return `<div class="est-painel"><div class="est-cena" style="aspect-ratio:390/${arte.h}"><svg viewBox="0 0 390 ${arte.h}" preserveAspectRatio="none" aria-hidden="true">${arte.svg}</svg>${nos}</div>${aviso}</div>`;
}

function vTrilha() {
  const aberta = ST.estAberta || 0, anima = ST.estAnima; ST.estAnima = false;
  const completo = cursoCompleto();
  return `<svg width="0" height="0" aria-hidden="true" style="position:absolute">${CURSO_ARTE.defs}</svg>
  ${completo ? '<a class="card row" href="#/estudos/carta" style="display:flex;border-color:#FFD166"><b class="sp">Uma carta pra você</b><span>›</span></a>' : ''}
  <div class="est-trilha ${anima ? 'anima' : ''}">${CURSO_SESSOES.map((info, i) => {
    const s = i + 1, livre = sessaoLiberada(s), on = aberta === s, tom = TONS[s] || TONS[2];
    const sub = livre ? `${feitasNa(s)} de ${aulasNa(s)} aulas` : `${aulasNa(s)} aulas`;
    return `<div class="est-sessao"><button class="est-cab ${livre ? '' : 'trancada'} ${on ? 'on' : ''}" data-act="estSessao" data-s="${s}" style="${on && livre ? `background:${tom[0]};border-color:${tom[1]}` : ''}" aria-expanded="${on}">
      <span class="sp"><b>Sessão ${s} · ${e(info.n)}</b><small>${sub}</small></span>${livre ? `<em>${on ? '▲' : '▼'}</em>` : svgCadeado}</button>
      ${on ? (livre ? painelSessao(s) : `<div class="est-painel">${svgCena(s)}<p class="sm mut" style="text-align:center">Termine a sessão ${s - 1} pra abrir esta.</p></div>`) : ''}</div>`;
  }).join('')}</div>`;
}

/* ---------- Primeiros Socorros ---------- */
const PS_FONES = [['192', 'SAMU'], ['193', 'Bombeiros'], ['08007226001', 'Intoxicação', '0800 722 6001']];
const psEmergencia = () => `<div class="card ps-sos"><b>Em emergência de verdade, ligue primeiro</b><div class="row">${PS_FONES.map(([n, nome, mostra]) => `<a class="btn sp" href="tel:${n}"><strong>${mostra || n}</strong><small>${nome}</small></a>`).join('')}</div></div>`;
/* o fim do curso: aparece quando a caveirinha chega em casa */
let PS_VOLTA = 0;
function psParabens() {
  folha(`<div style="text-align:center"><img src="icon-enf-192.png" width="96" height="96" alt="Caveira enfermeira"><h2 style="margin-top:8px">Parabéns por concluir o curso!</h2>
    <p style="line-height:1.55">Numa emergência, <b>chame sempre um especialista</b>.</p>
    <p class="mut" style="line-height:1.55">Este mini-curso é pra você ter o conhecimento, caso um dia precise colocar em prática.</p>
    <div class="row" style="margin:14px 0"><a class="btn sp" href="tel:192">SAMU 192</a><a class="btn sp" href="tel:193">Bombeiros 193</a></div>
    ${psCompleto() ? '<p class="xs mut">O ícone Enfermeira foi liberado no seu perfil.</p>' : ''}<button class="btn ghost full" data-act="fechar">Fechar</button></div>`);
  confete();
}
// deixa a caveirinha andar até a casa e só então abre o aviso
function psCaminhada() {
  const vez = ++PS_VOLTA, cena = $('.ps-casa'); if (!cena) return;
  const cab = $('.est-cab[data-s="108"]');
  // rola só depois que o painel termina de abrir
  if (cab) setTimeout(() => { if (vez === PS_VOLTA) window.scrollTo({ top: cab.parentElement.getBoundingClientRect().top + scrollY - 76, behavior: 'smooth' }); }, 850);
  const svg = cena.querySelector('svg'); if (svg.setCurrentTime) svg.setCurrentTime(0);
  setTimeout(() => { if (vez === PS_VOLTA && ST.psAberta === 108 && location.hash.startsWith('#/estudos/ps') && $('.ps-casa')) psParabens(); }, 5000);
}
function psPainel(s) {
  if (s === 108) {
    const a = PS_ARTE.cena(s);
    return `<div class="est-painel ps-aulas"><div class="est-cena ps-casa" style="aspect-ratio:390/${a.h}"><svg viewBox="0 0 390 ${a.h}" preserveAspectRatio="none" aria-hidden="true">${a.svg}</svg>
      <button class="ps-lar" data-act="psCasa" style="top:${a.ys[0] / a.h * 100}%" aria-label="Chegou em casa"><span>Em casa</span></button></div></div>`;
  }
  const a = PS_ARTE.cena(s), x = sessaoDe(s), prox = x.aulas.findIndex((_, j) => !aulaFeita(s, j + 1));
  const nos = x.aulas.map((nome, j) => {
    const l = j + 1, est = aulaFeita(s, l) ? 'ok' : j === prox ? 'now' : 'aberta';
    return `<button class="est-no ${est}" data-act="estNo" data-s="${s}" data-l="${l}" style="left:${a.xs[j] / 3.9}%;top:${a.ys[j] / a.h * 100}%;animation-delay:${.2 + j * .06}s" aria-label="${e(nome)}"><i>${est === 'ok' ? '✓' : est === 'now' ? '▶' : l}</i><span>${e(nome)}</span></button>`;
  }).join('');
  return `<div class="est-painel ps-aulas"><div class="est-cena" style="aspect-ratio:390/${a.h}"><svg viewBox="0 0 390 ${a.h}" preserveAspectRatio="none" aria-hidden="true">${a.svg}</svg>${nos}</div></div>`;
}
function vPSAulas() {
  if (ST.psAberta === undefined) ST.psAberta = 101;
  const aberta = ST.psAberta || 0, anima = ST.psAnima; ST.psAnima = false;
  return `<svg width="0" height="0" aria-hidden="true" style="position:absolute">${CURSO_ARTE.defs}${PS_ARTE.defs}</svg><div class="est-trilha ${anima ? 'anima' : ''}">${PS_SESSOES.map((x, i) => {
    const s = i + 101, on = aberta === s, tom = PS_TONS[s], livre = sessaoLiberada(s);
    const sub = s === 108 ? PS_LUGAR[i] : `${PS_LUGAR[i]} · ${feitasNa(s)} de ${aulasNa(s)} aula${aulasNa(s) === 1 ? '' : 's'}`;
    return `<div class="est-sessao"><button class="est-cab ps-cab ${livre ? '' : 'trancada'} ${on && livre ? 'on' : ''}" data-act="psSessao" data-s="${s}" style="${on && livre ? `background:${tom[0]};border-color:${tom[1]}` : ''}" aria-expanded="${on && livre}"><span class="sp"><b>${i + 1} · ${e(x.n)}</b><small>${sub}</small></span>${livre ? `<em>${on ? '▲' : '▼'}</em>` : svgCadeado}</button>
      ${on && livre ? psPainel(s) : ''}</div>`;
  }).join('')}</div>`;
}
function vPS(aba) {
  aba = ['aulas', 'rev', 'notas'].includes(aba) ? aba : (ST.psAba || 'aulas'); ST.psAba = aba;
  const p = paraRevisar(true);
  const abas = `<div class="tabs">${[['aulas', 'Aulas'], ['rev', 'Revisão'], ['notas', 'Anotações']].map(([id, n]) => `<a href="#/estudos/ps/${id}" class="${aba === id ? 'on' : ''}">${n}${id === 'rev' && p.length ? ` (${p.length})` : ''}</a>`).join('')}</div>`;
  let corpo = '';
  if (aba === 'aulas') corpo = vPSAulas() + '<p class="xs mut ps-fontes">Fontes: American Heart Association (diretrizes 2025 de RCP e engasgo; primeiros socorros 2024), Ministério da Saúde/SAMU, Corpo de Bombeiros, Sobrasa e Anvisa. Atualizado em 14/12/2026. Não substitui um curso presencial.</p>';
  if (aba === 'rev') corpo = p.length ? `<p class="mut sm">As perguntas que você errou ficam aqui até acertar.</p>
      <button class="btn full" data-act="estIr" data-v="aula/revps">Revisar ${p.length === 1 ? '1 pergunta' : p.length + ' perguntas'}</button>
      <div class="card list" style="margin-top:14px">${p.map(k => { const [s, l] = k.split('.'); return `<div class="li"><div class="sp"><b class="sm">${e(cartaDe(k)[1])}</b><div class="xs mut">${e(sessaoDe(+s).aulas[l - 1])}</div></div></div>`; }).join('')}</div>`
    : '<div class="card empty">Nada pra revisar. Quando errar uma pergunta, ela aparece aqui.</div>';
  if (aba === 'notas') corpo = listaNotas('ps');
  return estMarca('ps', 'est-marcao') + topo('Primeiros Socorros', { voltar: true }) + psEmergencia() + abas + corpo;
}

function vTema(id) {
  const t = temas().find(x => x.id === id);
  if (!t) return topo('Estudos', { voltar: true }) + '<div class="card empty">Essa linha de estudo não existe mais.</div>';
  return topo(t.nome, { voltar: true }) + `<p class="mut sm">Este tema ainda não tem aulas prontas. Guarde aqui o que for aprendendo.</p>${listaNotas(t.id)}
  <div style="text-align:center;margin-top:20px"><button class="sm mut" data-act="estApagarTema" data-id="${e(t.id)}">Apagar esta linha de estudo</button></div>`;
}

/* ---------- aula ---------- */
let AULA = null;
const embaralha = l => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
function abrirAula(id) {
  let chaves;
  if (ehRev(id)) chaves = paraRevisar(id === 'revps');
  else {
    const [s, l] = id.split('.').map(Number);
    if (!CURSO_AULAS[id] || !aulaLiberada(s, l)) return null;
    chaves = CURSO_AULAS[id].map((_, i) => `${id}.${i}`);
  }
  if (!chaves.length) return null;
  let i = 0;
  try { const g = JSON.parse(localStorage.getItem('msw_aula_pos')); if (g && g.id === id && !ehRev(id)) i = Math.min(g.i, chaves.length - 1); } catch (err) { }
  return { id, chaves, i, ok: {}, erradas: {}, ordem: {}, pop: null, fim: false, lado: 1 };
}
function guardaPosicao() { try { localStorage.setItem('msw_aula_pos', JSON.stringify(AULA.fim ? {} : { id: AULA.id, i: AULA.i })); } catch (err) { } }

function barrasCarta(g) {
  const max = Math.max(...g.map(x => x[1]));
  return `<div class="est-graf">${g.map(([r, v, t], i) => `<div><b>${e(t)}</b><i style="height:${Math.max(6, v / max * 110)}px;animation-delay:${i * .15}s"></i><span>${e(r)}</span></div>`).join('')}</div>`;
}
function vAula(id = '') {
  if (!AULA || AULA.id !== id) AULA = abrirAula(id);
  if (!AULA) return topo('Estudos', { voltar: true }) + '<div class="card empty">Essa aula não está disponível.<br><br><a class="btn" href="#/estudos">Voltar pros estudos</a></div>';
  if (AULA.fim) return vFimAula();
  const k = AULA.chaves[AULA.i], c = cartaDe(k), n = AULA.chaves.length, q = c[0] === 'q';
  const titulo = ehRev(id) ? 'Revisão' : `Lição ${id.split('.')[1]}`;
  let corpo;
  if (q) {
    if (!AULA.ordem[k]) AULA.ordem[k] = embaralha([c[2], c[3], c[4]]);
    corpo = `<h1>${e(c[1])}</h1>${AULA.ordem[k].map((t, j) => `<button class="est-op ${AULA.ok[k] && t === c[2] ? 'certa' : ''} ${(AULA.erradas[k] || []).includes(t) ? 'errada' : ''}" data-act="estResp" data-v="${j}">${e(t)}${AULA.ok[k] && t === c[2] ? ' ✓' : ''}</button>`).join('')}
      ${AULA.ok[k] ? '' : '<p class="xs mut" style="text-align:center">Toque numa resposta</p>'}`;
  } else {
    // nos cartões dos socorros o 4º campo pode pedir um desenho animado
    const desenho = String(c[3] || '').startsWith('anim=') ? c[3].slice(5) : '';
    corpo = `<h1>${e(c[1])}</h1>${desenho ? PS_ANIM[desenho]() : ''}<div class="est-texto">${c[2]}</div>${c[3] && !desenho ? barrasCarta(c[3]) : ''}`;
  }
  const podeIr = !q || AULA.ok[k], ultimo = AULA.i === n - 1;
  return `<div class="est-aula">
    <div class="row"><button class="ibtn" data-act="estSair" aria-label="Fechar aula">✕</button><div class="bar sp"><i style="width:${Math.round((AULA.i + (podeIr ? 1 : 0)) / n * 100)}%;background:#7FD8B0"></i></div></div>
    <div class="est-carta ${AULA.lado < 0 ? 'volta' : ''}"><div class="est-rot">${titulo} · cartão ${AULA.i + 1} de ${n}${q ? ' · sua vez' : c[0] === 'x' ? ' · exemplo' : ''}</div>${corpo}</div>
    <div class="est-nav"><button class="btn ghost" data-act="estVolta" ${AULA.i ? '' : 'disabled'} aria-label="Cartão anterior">←</button>
      <button class="btn sp" data-act="estProx" ${podeIr ? '' : 'disabled'}>${ultimo ? 'Concluir' : 'Próximo'} →</button></div>
    ${AULA.pop ? popAula(c) : ''}</div>`;
}
function popAula(c) {
  return AULA.pop.certo
    ? `<div class="est-pop bom" role="status"><h2>${e(AULA.pop.titulo)}</h2><p>${e(c[5])}</p><button class="btn full" data-act="estProx">Continuar</button></div>`
    : `<div class="est-pop quase" role="status"><h2>Quase! Bora entender</h2><p>${e(c[5])}</p><p class="sm">Essa pergunta fica na Revisão. <button data-act="estDuvida" style="text-decoration:underline;font-weight:700">Ainda com dúvida?</button></p><button class="btn full" data-act="estFechaPop">Entendi, tentar de novo</button></div>`;
}
function vFimAula() {
  const rev = ehRev(AULA.id), [s, l] = rev ? [0, 0] : AULA.id.split('.').map(Number);
  const ps = AULA.id === 'revps' || ehPS(s), faltam = rev ? paraRevisar(ps).length : 0;
  const prox = !rev && CURSO_AULAS[`${s}.${l + 1}`] ? `${s}.${l + 1}` : '';
  return `<div class="est-fim"><div class="est-coracao">★</div><h1>${rev ? 'Revisão feita!' : l === aulasNa(s) ? `Sessão ${numSessao(s)} concluída!` : 'Aula concluída!'}</h1>
    ${AULA.ganho ? `<div class="est-xp">+${AULA.ganho} XP</div>` : ''}
    <p class="mut">${rev ? (faltam ? `Ainda ficaram ${faltam} pra depois.` : 'Sua revisão está zerada.') : e(sessaoDe(s).aulas[l - 1])}</p>
    ${prox ? `<button class="btn full" data-act="estIr" data-v="aula/${prox}">Próxima aula</button>` : ''}
    <button class="btn ${prox ? 'ghost' : ''} full" data-act="estSair">${AULA.id === '107.1' ? 'Ir pra casa' : `Voltar ${rev ? 'pra revisão' : ps ? 'pras aulas' : 'pra trilha'}`}</button></div>`;
}
function confete() {
  const cores = ['#FFD166', '#7FD8B0', '#FF6FB5', '#B388FF', '#FF8A3D', '#D9C3A0'];
  const box = document.createElement('div'); box.className = 'est-confete';
  box.innerHTML = [...Array(50)].map((_, i) => `<i style="left:${Math.random() * 100}%;background:${cores[i % cores.length]};animation-delay:${Math.random() * .4}s;animation-duration:${1.3 + Math.random()}s;--r:${Math.random() * 720 - 360}deg"></i>`).join('');
  document.body.appendChild(box); setTimeout(() => box.remove(), 2900);
}
function concluirAula() {
  const antes = xp();
  if (!ehRev(AULA.id)) {
    const [s, l] = AULA.id.split('.');
    if (!aulaFeita(+s, +l)) setCfg(`est|aula|${s}.${l}`, '1');
  }
  if (!B(cfg('est|dia|' + today()))) setCfg('est|dia|' + today(), '1');
  AULA.ganho = xp() - antes; AULA.fim = true; AULA.pop = null; guardaPosicao();
  if (AULA.ganho && cursoCompleto()) { location.replace('#/estudos/carta'); return; }
  render(); confete();
}
function andar(passo) {
  if (!AULA || AULA.fim) return;
  const k = AULA.chaves[AULA.i], c = cartaDe(k);
  if (passo > 0) {
    if (c[0] === 'q' && !AULA.ok[k]) return;
    if (AULA.i === AULA.chaves.length - 1) return concluirAula();
  } else if (!AULA.i) return;
  AULA.i += passo; AULA.lado = passo; AULA.pop = null; guardaPosicao(); render(); window.scrollTo(0, 0);
}

/* ---------- carta e ícone ---------- */
function vCarta() {
  if (!cursoCompleto()) return topo('Estudos', { voltar: true }) + '<div class="card empty">A carta aparece quando você concluir o curso inteiro.</div>';
  setTimeout(confete, 100);
  return topo('Investimentos', { voltar: true }) + `<div style="text-align:center"><div class="est-coracao" style="color:#FF8FA3">♥</div><h1>Você chegou ao altar!</h1></div>
  <div class="card" style="line-height:1.6;margin-top:14px">Oi! Parabéns por concluir o curso inteiro.<br><br>Teve dia fácil e teve dia em que deu vontade de deixar pra depois, e mesmo assim você voltou. Cada aula virou uma árvore, uma casa, uma janela acesa. Essa cidade foi você que construiu.<br><br>Espero que tenha gostado do caminho tanto quanto eu gostei de montar ele pra você. Guarde esse orgulho, ele é todo seu.<div style="margin-top:10px;color:var(--acc)">Com carinho,<br>a desenvolvedora</div></div>
  <div class="card" style="text-align:center;border-color:#FFD166"><img src="icon-up-192.png" alt="Caveira com a flecha do investimento" width="96" height="96"><p><b style="color:#FFD166">Ícone secreto desbloqueado</b></p><a class="btn full" href="#/perfil">Ver no meu perfil</a></div>`;
}
const CORES_FAIXA = { preto: '#111111', vermelho: '#E0233B', azul: '#2563C9', verde: '#2E9E5B', roxo: '#7B45B5', dourado: '#D99A17' };
const CORES_FOGO = { laranja: '#FFB321', vermelho: '#FF3B30', azul: '#4FC3FF', verde: '#5CF08A', roxo: '#C06BFF', rosa: '#FF6FB5' };
const doModoCaveira = v => v === 'rachado' || (v.startsWith('faixa-') && v.slice(6) in CORES_FAIXA) || (v.startsWith('chama-') && v.slice(6) in CORES_FOGO);
// por enquanto os do Modo caveira só aparecem pra desenvolvedora testar (os níveis ainda não existem no app)
const psCompleto = () => psTotal() > 0 && psFeitas() === psTotal();
const iconeAtual = () => { const v = String(cfg('est|icone') || ''); return v === 'classica' || (v === 'up' && (cursoCompleto() || soDev())) || (v === 'enf' && (psCompleto() || soDev())) || (doModoCaveira(v) && soDev()) ? v : ''; };
// o ícone escolhido vale; sem escolha, o visual Caveira de Ouro manda
const iconeArquivo = () => iconeAtual() || (visualAtual() === 'ouro' ? 'ouro' : '');
function pedirIconeNoCelular() { if (window.MSApp && MSApp.icone) MSApp.icone(iconeArquivo() || 'padrao'); }
function iconesCaveira(a) {
  if (!soDev()) return '';
  const op = (v, nome, sub) => `<button type="button" class="est-icone ${a === v ? 'on' : ''}" data-act="estIcone" data-v="${v}"><img src="icon-${v}-192.png" alt=""><span><b>${nome}</b><small>${sub}</small></span></button>`;
  const cores = (pre, mapa, titulo) => `<div class="xs mut" style="margin:8px 0 6px">${titulo}</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">${Object.entries(mapa).map(([n, c]) => `<button type="button" data-act="estIcone" data-v="${pre}-${n}" aria-label="${titulo}: ${n}" aria-pressed="${a === pre + '-' + n}" style="width:44px;height:44px;border-radius:50%;background:${c};border:${a === pre + '-' + n ? '3px solid #fff' : '1px solid #888'}"></button>`).join('')}</div>`;
  const fx = a.startsWith('faixa-') ? a : 'faixa-preto', ch = a.startsWith('chama-') ? a : 'chama-laranja';
  return `<div class="lbl">Ícones do Modo caveira</div>
    ${op('rachado', 'Rachaduras de ouro', '30 dias')}
    ${op(fx, 'Faixa', '90 dias')}${cores('faixa', CORES_FAIXA, 'Cor da faixa')}
    ${op(ch, 'Em chamas', '180 dias')}${cores('chama', CORES_FOGO, 'Cor do fogo')}`;
}
function blocoIcone() {
  const livre = cursoCompleto() || soDev(), a = iconeAtual();
  const op = (v, img, nome, sub) => `<button type="button" class="est-icone ${a === v ? 'on' : ''}" data-act="estIcone" data-v="${v}">${img}<span><b>${nome}</b><small>${sub}</small></span></button>`;
  return `<div class="lbl">Ícone do app</div>
    ${op('', '<img src="icon-192.png" alt="">', 'Caveira vermelha', 'O ícone do app')}
    ${op('classica', '<img src="icon-classica-192.png" alt="">', 'Caveira clássica', 'A primeira de todas')}
    ${livre ? op('up', '<img src="icon-up-192.png" alt="">', 'Up secreto', 'Desbloqueado no curso') : op('trancado', `<i>${svgCadeado}</i>`, 'Ícone secreto', 'Conclua o curso de Investimentos')}
    ${psCompleto() || soDev() ? op('enf', '<img src="icon-enf-192.png" alt="">', 'Enfermeira', 'Primeiros Socorros') : op('trancado', `<i>${svgCadeado}</i>`, 'Caveira enfermeira', 'Conclua Primeiros Socorros')}
    ${iconesCaveira(a)}
    <p class="xs mut">${window.MSApp && MSApp.icone ? 'Na tela do celular, o ícone muda quando você sai do app.' : 'Se o ícone da tela inicial não mudar, remova o atalho e adicione o app de novo.'}</p>`;
}
function aplicarIcone() {
  const v = iconeArquivo(), suf = v ? '-' + v : '';
  const set = (sel, href) => { const el = document.querySelector(sel); if (el && el.getAttribute('href') !== href) el.setAttribute('href', href); };
  set('link[rel=manifest]', `manifest${v === 'classica' || v === 'ouro' || v === 'up' || v === 'enf' ? suf : ''}.webmanifest`);
  set('link[rel=icon]', `icon${suf}-192.png`);
  set('link[rel=apple-touch-icon]', `icon${suf}-192.png`);
}

/* ---------- dúvidas: leva o conteúdo junto pra perguntar ao Claude ---------- */
const textoPuro = h => semTags(String(h).replace(/<br\s*\/?>/g, ' '));
function cartaEmTexto(c, i) {
  if (c[0] === 'q') return `Cartão ${i + 1} (pergunta): ${c[1]} Opções: ${[c[2], c[3], c[4]].join(' / ')}. Resposta certa: ${c[2]}. Explicação: ${c[5]}`;
  return `Cartão ${i + 1}: ${c[1]}. ${textoPuro(c[2])}`;
}
const comAula = s => [...Array(aulasNa(s))].map((_, i) => i + 1).filter(l => CURSO_AULAS[s + '.' + l]);
function ondeEstou() {
  if (AULA && !AULA.fim) { const [s, l, i] = AULA.chaves[AULA.i].split('.').map(Number); return { s, l, i }; }
  const s = location.hash.startsWith('#/estudos/ps') ? (ST.psAberta && comAula(ST.psAberta).length ? ST.psAberta : 101) : (ST.estAberta && comAula(ST.estAberta).length ? ST.estAberta : 1);
  const l = comAula(s).find(x => !aulaFeita(s, x)) || 1;
  return { s, l, i: -1 };
}
function folhaDuvida(o, texto = '') {
  const cartas = CURSO_AULAS[o.s + '.' + o.l] || [];
  const op = (v, t, at) => `<option value="${v}" ${v === at ? 'selected' : ''}>${e(t)}</option>`;
  folha(`<h2>Qual é a sua dúvida?</h2><form id="estDuvida" onsubmit="return false">
    <label class="f">Sessão</label><select name="s" data-duvida="s">${(ehPS(o.s) ? PS_SESSOES : CURSO_SESSOES).map((x, i) => { const s = ehPS(o.s) ? i + 101 : i + 1; return comAula(s).length ? op(s, `${i + 1} · ${x.n}`, o.s) : ''; }).join('')}</select>
    <label class="f">Aula</label><select name="l" data-duvida="l">${comAula(o.s).map(l => op(l, `${l} · ${sessaoDe(o.s).aulas[l - 1]}`, o.l)).join('')}</select>
    <label class="f">Cartão</label><select name="i" data-duvida="i">${op(-1, 'A aula toda', o.i)}${cartas.map((c, i) => op(i, `${i + 1} · ${c[1]}`, o.i)).join('')}</select>
    <label class="f">O que você não entendeu?</label><textarea name="txt" placeholder="${ehPS(o.s) ? 'Ex.: quando não posso virar a pessoa?' : 'Ex.: não entendi por que deu 242'}">${e(texto)}</textarea>
    <div style="height:12px"></div><button class="btn full" data-act="estMandar" data-v="enviar">Perguntar ao Claude</button>
    <div style="height:8px"></div><button class="btn ghost full" data-act="estMandar" data-v="copiar">Só copiar a pergunta</button>
    <p class="xs mut">A pergunta vai com o texto da aula junto, pra resposta ser sobre o que você leu.</p></form>`);
}
function textoDuvida(s, l, i, duvida) {
  const cartas = CURSO_AULAS[s + '.' + l] || [];
  const trecho = i >= 0 && cartas[i] ? cartaEmTexto(cartas[i], i) : cartas.map(cartaEmTexto).join('\n');
  return `Tenho uma dúvida no curso de ${ehPS(s) ? 'Primeiros Socorros' : 'Investimentos'} do meu app Melhor de Si.\nSessão ${numSessao(s)} (${sessaoDe(s).n}), aula ${l} (${sessaoDe(s).aulas[l - 1]})${i >= 0 ? `, cartão ${i + 1}` : ''}.\n\nO que o app diz:\n${trecho}\n\nMinha dúvida: ${duvida}\n\nMe explica de um jeito simples, com um exemplo.`;
}
function botaoDuvida(mostra) {
  let bt = $('#estduvida');
  if (!mostra) { if (bt) bt.remove(); return; }
  if (!bt) { bt = document.createElement('button'); bt.id = 'estduvida'; bt.dataset.act = 'estDuvida'; bt.setAttribute('aria-label', 'Tirar uma dúvida'); bt.textContent = '?'; document.body.appendChild(bt); }
}
document.addEventListener('change', ev => {
  const el = ev.target; if (!el.dataset || !el.dataset.duvida) return;
  const f = el.form, s = +f.s.value, campo = el.dataset.duvida;
  if (campo === 'i') return;
  folhaDuvida({ s, l: campo === 's' ? comAula(s)[0] : +f.l.value, i: -1 }, f.txt.value);
});

/* ---------- anotações ---------- */
let NOTA = null, timerNota = null;
function listaNotas(est) {
  const l = notasDe(est);
  return `<button class="btn full" data-act="estNovaNota" data-v="${e(est)}">+ Nova anotação</button>
  <div style="height:14px"></div>${l.length ? `${modoBt('notas')}<div class="card list${quad('notas')}">${l.map(n => `<a class="li" href="#/nota/${e(n.id)}"><div class="sp"><b>${e(n.t || 'Sem título')}</b><div class="xs mut">${e(semTags((n.l || []).map(x => x.h).join(' · ')).slice(0, 60))}</div></div><span class="mut">›</span></a>`).join('')}</div>` : '<div class="card empty">Nenhuma anotação ainda.</div>'}`;
}
const semTags = h => new DOMParser().parseFromString(String(h).replace(/<br>/g, ' '), 'text/html').body.textContent;
// só deixa passar negrito, itálico, sublinhado e marca-texto
function limpa(html) {
  const doc = new DOMParser().parseFromString(String(html || ''), 'text/html');
  const anda = no => [...no.childNodes].map(x => {
    if (x.nodeType === 3) return e(x.textContent);
    if (x.nodeType !== 1) return '';
    const dentro = anda(x), st = x.style, t = x.tagName;
    if (t === 'BR') return '';
    if (!dentro) return '';
    let r = dentro;
    if (t === 'B' || t === 'STRONG' || /bold|[6-9]00/.test(st.fontWeight)) r = `<b>${r}</b>`;
    if (t === 'I' || t === 'EM' || st.fontStyle === 'italic') r = `<i>${r}</i>`;
    if (t === 'U' || /underline/.test(st.textDecoration || st.textDecorationLine)) r = `<u>${r}</u>`;
    if (t === 'MARK' || (st.backgroundColor && !/transparent|rgba\(0, 0, 0, 0\)/.test(st.backgroundColor))) r = `<mark>${r}</mark>`;
    return r;
  }).join('');
  return anda(doc.body);
}
function carregaNota(id) {
  const r = acha('Config', 'nota|' + id); if (!r) return null;
  const n = lerJson(r.valor, {});
  return { id, e: n.e, t: n.t || '', p: !!n.p, a: n.a, l: (n.l && n.l.length ? n.l : [{ h: '', n: 0 }]).map(x => ({ h: limpa(x.h), n: Math.max(0, Math.min(4, x.n | 0)), c: !!x.c })), f: 0 };
}
function salvaNota() {
  clearTimeout(timerNota); timerNota = null;
  if (!NOTA || !acha('Config', 'nota|' + NOTA.id)) return;
  const v = JSON.stringify({ e: NOTA.e, t: NOTA.t, p: NOTA.p, a: new Date().toISOString(), l: NOTA.l });
  if (v.length > 45000) return toast('Essa anotação ficou grande demais. Continue em outra.');
  const antes = lerJson(cfg('nota|' + NOTA.id), {});
  if (JSON.stringify([antes.t || '', !!antes.p, antes.l]) === JSON.stringify([NOTA.t, NOTA.p, NOTA.l])) return;
  setCfg('nota|' + NOTA.id, v);
}
const agendaNota = () => { clearTimeout(timerNota); timerNota = setTimeout(salvaNota, 700); };
const fimRamo = (l, i) => { let j = i + 1; while (j < l.length && l[j].n > l[i].n) j++; return j; };
function linhasNota() {
  let some = null, html = '';
  NOTA.l.forEach((x, i) => {
    if (some !== null && x.n > some) return;
    some = null;
    const pai = fimRamo(NOTA.l, i) > i + 1;
    if (x.c && pai) some = x.n;
    html += `<div class="est-ln" style="--n:${x.n}">${pai ? `<button class="dobra" data-act="estDobra" data-i="${i}" aria-label="${x.c ? 'Abrir' : 'Recolher'}">${x.c ? '▸' : '▾'}</button>` : '<span class="dobra">•</span>'}<div class="tx" contenteditable="true" data-i="${i}">${x.h}</div></div>`;
  });
  return html;
}
function pintaNota(foco, noFim = true) {
  const box = $('#estLinhas'); if (!box) return;
  box.innerHTML = linhasNota();
  if (foco === undefined) return;
  const el = box.querySelector(`.tx[data-i="${foco}"]`); if (!el) return;
  NOTA.f = foco; el.focus();
  const r = document.createRange(); r.selectNodeContents(el); r.collapse(!noFim);
  const s = getSelection(); s.removeAllRanges(); s.addRange(r);
}
function vNota(id) {
  if (!NOTA || NOTA.id !== id) NOTA = carregaNota(id);
  if (!NOTA) return topo('Anotação', { voltar: true }) + '<div class="card empty">Essa anotação não existe mais.</div>';
  const bt = (act, v, txt, rot) => `<button type="button" data-act="${act}" data-v="${v}" aria-label="${rot}">${txt}</button>`;
  return topo('Anotação', { voltar: true }) + `<input id="estTitulo" value="${e(NOTA.t)}" placeholder="Título" maxlength="80">
  <div class="est-ferr">${bt('estFmt', 'bold', '<b>N</b>', 'Negrito')}${bt('estFmt', 'italic', '<i>I</i>', 'Itálico')}${bt('estFmt', 'underline', '<u>S</u>', 'Sublinhado')}${bt('estFmt', 'marca', '<mark>A</mark>', 'Marca-texto')}${bt('estRecuo', -1, '⇤', 'Voltar o parágrafo')}${bt('estRecuo', 1, '⇥', 'Avançar o parágrafo')}${bt('estLinha', 'nova', '↵', 'Nova linha')}${bt('estLinha', 'apaga', '⌫', 'Apagar a linha')}</div>
  <div class="chips" style="margin:0 0 10px"><button class="chip ${NOTA.p ? 'on' : ''}" data-act="estPauta" data-v="1">Com pauta</button><button class="chip ${NOTA.p ? '' : 'on'}" data-act="estPauta" data-v="">Sem pauta</button></div>
  <div class="card est-folha ${NOTA.p ? 'pauta' : ''}" id="estLinhas">${linhasNota()}</div>
  <div style="text-align:center;margin-top:16px"><button class="sm mut" data-act="estApagarNota">Apagar anotação</button></div>`;
}
function novaLinha() {
  const i = NOTA.f, x = NOTA.l[i];
  const j = x.c ? fimRamo(NOTA.l, i) : i + 1;
  const filho = !x.c && fimRamo(NOTA.l, i) > i + 1;
  NOTA.l.splice(j, 0, { h: '', n: filho ? x.n + 1 : x.n });
  pintaNota(j); agendaNota();
}
function apagaLinha() {
  const i = NOTA.f;
  if (NOTA.l.length === 1) NOTA.l[0] = { h: '', n: 0 };
  else {
    const n = NOTA.l[i].n, fim = fimRamo(NOTA.l, i);
    for (let j = i + 1; j < fim; j++) NOTA.l[j].n = Math.max(n, NOTA.l[j].n - 1);
    NOTA.l.splice(i, 1);
  }
  let alvo = Math.max(0, i - 1);
  NOTA.l.forEach((x, j) => { if (x.c && j < alvo && fimRamo(NOTA.l, j) > alvo) alvo = j; });
  pintaNota(alvo); agendaNota();
}

/* ---------- ações ---------- */
const EST_ACT = {
  estDuvida: () => folhaDuvida(ondeEstou()),
  estMandar: d => {
    const f = $('#estDuvida'), duvida = f.txt.value.trim(); if (!duvida) return toast('Escreve a sua dúvida');
    const txt = textoDuvida(+f.s.value, +f.l.value, +f.i.value, duvida);
    const copiar = () => navigator.clipboard.writeText(txt).then(() => toast('Pergunta copiada. Cole no Claude.'), () => folha(`<h2>Copie a pergunta</h2><textarea readonly style="min-height:200px">${e(txt)}</textarea>`));
    if (d.v === 'enviar' && navigator.share) navigator.share({ text: txt }).then(fecharTudo, err => { if (err.name !== 'AbortError') copiar(); });
    else copiar();
  },
  estIr: d => {
    if (d.v.startsWith('aula/')) { AULA = null; if (location.hash.startsWith('#/aula/')) return location.replace('#/' + d.v); ST.estVeio = true; }
    location.hash = '#/' + d.v;
  },
  estPedir: () => {
    const f = $('#estNovo'), nome = f.nome.value.trim(); if (!nome) return toast('Diz o que você quer estudar');
    if (/^invest/i.test(nome)) { location.hash = '#/estudos/inv'; return; }
    if (/primeiros?\s*socorr/i.test(nome)) { location.hash = '#/estudos/ps'; return; }
    const id = uid('p'), dev = typeof CONTAS === 'undefined' || CONTAS.ehDev();
    setCfg('ped|' + id, JSON.stringify({ nome, nivel: f.nivel.value, a: today(), ok: 0 }));
    if (typeof CONTAS !== 'undefined' && CONTAS.pedirCurso) CONTAS.pedirCurso(id, nome, f.nivel.value);
    f.nome.value = '';
    folha(`<div class="pedok">${svgLamparina}<h2>Pedido enviado para a desenvolvedora</h2><p class="mut sm">${e(nome)} ${dev ? 'fica pendente em Pedidos, no menu ☰ › Usuários.' : 'foi anotado. Quando o curso ficar pronto, ele aparece aqui em Estudos.'}</p>
      <button class="btn full" data-act="${dev ? 'pedVer' : 'fechar'}">${dev ? 'Ver os pedidos' : 'Fechar'}</button></div>`);
  },
  pedVer: () => { fecharTudo(); location.hash = '#/pedidos'; },
  pedFeito: d => {
    const meus = pedidosDoCurso(d.v), s = cursosServidor(), c = (s && s.lista || cursosLocais()).find(x => x.chave === d.v), ok = c && c.ok ? 0 : 1;
    meus.forEach(p => { const { id, ...v } = p; setCfg('ped|' + id, JSON.stringify({ ...v, ok })); });
    if (s && CONTAS.cursoOk) CONTAS.cursoOk(d.v, ok); render();
  },
  pedApagar: d => {
    if (!confirm('Apagar este pedido?')) return;
    pedidosDoCurso(d.v).forEach(p => apaga('Config', { chave: 'ped|' + p.id }));
    if (cursosServidor() && CONTAS.cursoApagar) CONTAS.cursoApagar(d.v); render();
  },
  estApagarTema: d => {
    if (!confirm('Apagar esta linha de estudo e as anotações dela?')) return;
    notasDe(d.id).forEach(n => apaga('Config', { chave: 'nota|' + n.id }));
    setCfg('est|temas', JSON.stringify(temas().filter(t => t.id !== d.id))); location.hash = '#/estudos';
  },
  estSessao: (d, el) => {
    const s = +d.s;
    if (ST.estAberta === s) {
      const p = el.parentElement.querySelector('.est-painel');
      ST.estAberta = 0; estFundo();
      if (p) { p.style.maxHeight = p.scrollHeight + 'px'; p.offsetHeight; p.classList.add('fecha'); el.style.background = ''; el.style.borderColor = ''; setTimeout(() => { if (!ST.estAberta) render(); }, 450); }
      else render();
      return;
    }
    ST.estAberta = s; ST.estAnima = true; render();
    const cab = $(`.est-cab[data-s="${s}"]`);
    if (cab) window.scrollTo({ top: cab.parentElement.getBoundingClientRect().top + scrollY - 76, behavior: 'smooth' });
  },
  psToque: (d, el) => psToque(el),
  psGuia: (d, el) => psGuia(el),
  psCasa: () => { PS_VOLTA++; psParabens(); },
  psSessao: d => {
    const s = +d.s;
    if (!sessaoLiberada(s)) return toast(s === 107 ? 'Termine os 6 temas pra entrar na cirurgia' : 'Faça o intensivão pra ir pra casa');
    PS_VOLTA++; ST.psAberta = ST.psAberta === s ? 0 : s; ST.psAnima = !!ST.psAberta; ST.psChegar = ST.psAberta === 108; render(); estFundo();
    const cab = $(`.est-cab[data-s="${s}"]`);
    if (cab && ST.psAberta && ST.psAberta !== 108) {
      const rola = () => { if (cab.isConnected && ST.psAberta === s) window.scrollTo({ top: cab.parentElement.getBoundingClientRect().top + scrollY - 76, behavior: 'smooth' }); };
      rola(); setTimeout(rola, 850); // de novo quando o painel termina de abrir
    }
  },
  estNo: d => {
    const s = +d.s, l = +d.l;
    if (!CURSO_AULAS[s + '.' + l]) return toast('Essa aula ainda está sendo escrita');
    if (!aulaLiberada(s, l)) return toast('Termine a aula anterior primeiro');
    AULA = null; ST.estVeio = true; location.hash = `#/aula/${s}.${l}`;
  },
  estResp: d => {
    const k = AULA.chaves[AULA.i], c = cartaDe(k); if (AULA.ok[k] || AULA.pop) return;
    const t = AULA.ordem[k][+d.v];
    if (t === c[2]) {
      AULA.ok[k] = true; AULA.pop = { certo: true, titulo: FRASES_ACERTO[Math.floor(Math.random() * FRASES_ACERTO.length)] };
      if (ehRev(AULA.id) && !AULA.erradas[k]) apaga('Config', { chave: 'est|rev|' + k });
      render(); confete();
    } else {
      (AULA.erradas[k] = AULA.erradas[k] || []).push(t);
      if (!B(cfg('est|rev|' + k))) setCfg('est|rev|' + k, '1');
      AULA.pop = { certo: false }; render();
    }
  },
  estFechaPop: () => { AULA.pop = null; render(); },
  estProx: () => andar(1),
  estVolta: () => andar(-1),
  estSair: () => {
    const rev = AULA && ehRev(AULA.id);
    const ps = !!AULA && (AULA.id === 'revps' || psDaChave(AULA.id));
    if (AULA && !rev) { if (ps) ST.psAberta = +AULA.id.split('.')[0]; else ST.estAberta = +AULA.id.split('.')[0]; }
    if (AULA && AULA.id === '107.1' && AULA.fim) { ST.psAberta = 108; ST.psChegar = true; }
    AULA = null;
    if (ST.estVeio) { ST.estVeio = false; history.back(); }
    else location.replace(ps ? '#/estudos/ps/' + (rev ? 'rev' : 'aulas') : '#/estudos/inv/' + (rev ? 'rev' : 'trilha'));
  },
  estIcone: d => {
    if (d.v === 'trancado') return toast('Termine o curso pra descobrir');
    setCfg('est|icone', d.v || 'caveira'); aplicarIcone(); pedirIconeNoCelular(); render(); toast('Ícone trocado');
  },
  estNovaNota: d => {
    const id = uid('n');
    setCfg('nota|' + id, JSON.stringify({ e: d.v, t: '', p: true, a: new Date().toISOString(), l: [{ h: '', n: 0 }] }));
    location.hash = '#/nota/' + id;
  },
  estApagarNota: () => {
    if (!confirm('Apagar esta anotação?')) return;
    clearTimeout(timerNota); apaga('Config', { chave: 'nota|' + NOTA.id }); NOTA = null; history.back();
  },
  estPauta: d => { NOTA.p = !!d.v; agendaNota(); render(); },
  estDobra: d => { NOTA.l[+d.i].c = !NOTA.l[+d.i].c; pintaNota(); agendaNota(); },
  estRecuo: d => {
    const i = NOTA.f, l = NOTA.l, passo = +d.v, fim = fimRamo(l, i);
    const max = i ? l[i - 1].n + 1 : 0;
    if (passo > 0 ? l[i].n >= Math.min(4, max) : l[i].n <= 0) return;
    for (let j = i; j < fim; j++) l[j].n = Math.max(0, Math.min(4, l[j].n + passo));
    // se entrou dentro de um tópico fechado, abre ele
    for (let j = i - 1; j >= 0; j--) if (l[j].n < l[i].n) { l[j].c = false; break; }
    pintaNota(i); agendaNota();
  },
  estFmt: d => {
    const el = $(`#estLinhas .tx[data-i="${NOTA.f}"]`); if (!el) return;
    if (document.activeElement !== el) pintaNota(NOTA.f);
    const s = getSelection(); if (!s.rangeCount || s.isCollapsed) return toast('Selecione o texto primeiro');
    if (d.v === 'marca') {
      const no = s.anchorNode.parentElement, marca = no && no.closest('mark, span[style*="background"]');
      if (marca && el.contains(marca)) marca.replaceWith(...marca.childNodes);
      else { document.execCommand('styleWithCSS', false, true); document.execCommand('hiliteColor', false, '#7a6410'); document.execCommand('styleWithCSS', false, false); }
    } else document.execCommand(d.v);
    NOTA.l[NOTA.f].h = limpa(el.innerHTML); agendaNota();
  },
  estLinha: d => d.v === 'nova' ? novaLinha() : apagaLinha()
};

/* ---------- eventos próprios ---------- */
document.addEventListener('pointerdown', ev => { if (ev.target.closest && ev.target.closest('.est-ferr')) ev.preventDefault(); });
document.addEventListener('focusin', ev => { const el = ev.target; if (NOTA && el.matches && el.matches('#estLinhas .tx')) NOTA.f = +el.dataset.i; });
document.addEventListener('input', ev => {
  const el = ev.target; if (!NOTA || !el.matches) return;
  if (el.matches('#estTitulo')) { NOTA.t = el.value; agendaNota(); }
  if (el.matches('#estLinhas .tx')) { NOTA.l[+el.dataset.i].h = limpa(el.innerHTML); agendaNota(); }
});
document.addEventListener('beforeinput', ev => {
  const el = ev.target; if (!NOTA || !el.matches || !el.matches('#estLinhas .tx')) return;
  NOTA.f = +el.dataset.i;
  if (ev.inputType === 'insertParagraph' || ev.inputType === 'insertLineBreak') { ev.preventDefault(); novaLinha(); }
  else if (ev.inputType === 'deleteContentBackward' && !el.textContent && NOTA.l.length > 1) { ev.preventDefault(); apagaLinha(); }
});
document.addEventListener('paste', ev => {
  if (!ev.target.closest || !ev.target.closest('#estLinhas')) return;
  ev.preventDefault();
  document.execCommand('insertText', false, ev.clipboardData.getData('text/plain').replace(/\s*\n\s*/g, ' '));
});
// arrastar o cartão da aula pro lado
let toque = null;
document.addEventListener('touchstart', ev => { toque = ev.target.closest && ev.target.closest('.est-carta') ? [ev.touches[0].clientX, ev.touches[0].clientY] : null; }, { passive: true });
document.addEventListener('touchend', ev => {
  if (!toque) return;
  const dx = ev.changedTouches[0].clientX - toque[0], dy = ev.changedTouches[0].clientY - toque[1]; toque = null;
  if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5 && AULA && !(AULA.pop && !AULA.pop.certo)) andar(dx < 0 ? 1 : -1);
}, { passive: true });

/* a cor do fundo acompanha o cenário da sessão aberta */
function estFundo() {
  const naTrilha = /^#\/estudos\/inv(\/trilha)?$/.test(location.hash) && (ST.estAba || 'trilha') === 'trilha';
  const noHosp = /^#\/estudos\/ps(\/aulas)?$/.test(location.hash) && (ST.psAba || 'aulas') === 'aulas';
  const tom = naTrilha && ST.estAberta && sessaoLiberada(ST.estAberta) ? (TONS[ST.estAberta] || TONS[2])[2] : noHosp && PS_TONS[ST.psAberta] ? PS_TONS[ST.psAberta][2] : '';
  document.body.style.backgroundColor = tom;
}
/* chamado pelo app a cada troca de tela */
function estAoDesenhar(rota) {
  document.body.classList.toggle('naaula', rota === 'aula' && !!AULA);
  if (rota !== 'aula') { AULA = null; $$('.est-confete').forEach(x => x.remove()); }
  estFundo();
  if (ST.psChegar && $('.ps-casa')) { ST.psChegar = false; psCaminhada(); }
  botaoDuvida((rota === 'aula' && !!AULA && !AULA.fim) || /^#\/estudos\/(inv|ps)/.test(location.hash));
}
window.addEventListener('hashchange', () => { if (NOTA && !location.hash.startsWith('#/nota/')) { salvaNota(); NOTA = null; } });
window.addEventListener('pagehide', () => salvaNota());
document.addEventListener('visibilitychange', () => { if (document.hidden) salvaNota(); });
