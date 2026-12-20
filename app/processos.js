/* Rotina profissional: Processos (recursivos — um processo pode ter subprocessos, que são processos
   completos com a própria página), Tarefas (as folhas, com prazo e aguardando), Projetos paralelos
   (mesma coisa, só que numa lista separada, com cor), Repetição (reaparece desmarcado no intervalo) e
   Pedido a terceiro (o que você pediu pra alguém, com data de cobrar).
   Tudo na aba Config: proc|<id> guarda o processo (JSON) · procped|<id> guarda um pedido a terceiro. */
const REP_PERIODOS = [['nunca', 'Nunca'], ['diario', 'Diário'], ['semanal', 'Semanal'], ['mensal', 'Mensal'], ['trimestral', 'Trimestral'], ['semestral', 'Semestral'], ['anual', 'Anual']];
const REP_COM_CADA = ['semanal', 'mensal', 'trimestral', 'semestral', 'anual'];
const UNIDADE_REP = { semanal: 'semanas', mensal: 'meses', trimestral: 'trimestres', semestral: 'semestres', anual: 'anos' };
const rotProOn = () => typeof CONTAS !== 'undefined' && CONTAS.libera('rotinapro'); // liga na área Liberações (a desenvolvedora sempre vê)

/* ---------- processos (recursivos) ---------- */
const procTodos = () => T('Config').filter(r => String(r.chave).startsWith('proc|')).map(r => {
  const v = lerJson(r.valor, null); return v && v.nome ? Object.assign({ pai: '', tarefas: [], aguardando: false }, v, { id: String(r.chave).slice(5) }) : null;
}).filter(Boolean);
const procGet = (id, todos) => (todos || procTodos()).find(p => p.id === id);
const procSalvar = (id, v) => setCfg('proc|' + id, JSON.stringify(v));
const procFilhos = (id, todos) => todos.filter(p => p.pai === id);
const procRaizes = todos => todos.filter(p => !p.pai);
function procApagar(id, todos) {
  (todos || (todos = procTodos())).filter(p => p.pai === id).forEach(f => procApagar(f.id, todos));
  apaga('Config', { chave: 'proc|' + id });
}
function procTrilha(id, todos) {
  const t = []; let p = procGet(id, todos);
  while (p) { t.unshift(p.nome); p = p.pai ? procGet(p.pai, todos) : null; }
  return t;
}
function procProgresso(p, todos) {
  let tot = (p.tarefas || []).length, feitas = (p.tarefas || []).filter(t => t.feita).length;
  procFilhos(p.id, todos).forEach(f => { const r = procProgresso(f, todos); tot += r.tot; feitas += r.feitas; });
  return { tot, feitas };
}
function procAlgumAguardando(p, todos) {
  if (p.aguardando) return true;
  if ((p.tarefas || []).some(t => t.aguardando)) return true;
  return procFilhos(p.id, todos).some(f => procAlgumAguardando(f, todos));
}
function procHojeLista(todos) {
  const out = [];
  todos.forEach(p => (p.tarefas || []).forEach(t => { if (!t.feita && !t.aguardando) out.push({ p, t }); }));
  return out.sort((a, b) => a.t.nome.localeCompare(b.t.nome));
}
function procAguardandoPartes(todos) {
  const out = [];
  todos.forEach(p => { if (p.aguardando) out.push({ trilha: procTrilha(p.id, todos), act: 'procAguardar', id: p.id }); });
  todos.forEach(p => (p.tarefas || []).forEach(t => { if (t.aguardando) out.push({ trilha: procTrilha(p.id, todos).concat(t.nome), act: 'procTarefaAguardar', id: p.id, tid: t.id }); }));
  return out;
}

/* ---------- repetição: o processo reaparece sozinho, desmarcado ---------- */
function procProximaData(ds, periodo, n) {
  if (periodo === 'diario') return addDays(ds, 1);
  if (periodo === 'semanal') return addDays(ds, 7 * Math.max(1, n || 1));
  const meses = ({ mensal: 1, trimestral: 3, semestral: 6, anual: 12 }[periodo] || 1) * Math.max(1, n || 1);
  const d = parse(ds); return ymd(new Date(d.getFullYear(), d.getMonth() + meses, d.getDate()));
}
function procChecarRepeticoes() {
  const todos = procTodos(); let avisos = [];
  todos.forEach(p => {
    if (!p.rep || p.rep.periodo === 'nunca') return;
    if (!p.rep.proxima) { p.rep.proxima = procProximaData(p.criadoEm || today(), p.rep.periodo, p.rep.acada); procSalvar(p.id, p); return; }
    let proxima = p.rep.proxima, mexeu = false;
    while (proxima <= today()) { proxima = procProximaData(proxima, p.rep.periodo, p.rep.acada); mexeu = true; }
    if (mexeu) { p.tarefas = (p.tarefas || []).map(t => Object.assign({}, t, { feita: false })); p.rep = Object.assign({}, p.rep, { proxima }); procSalvar(p.id, p); avisos.push(p.nome); }
  });
  if (avisos.length) toast(plural(avisos.length, 'processo reiniciado', 'processos reiniciados') + ': ' + avisos.join(', '));
}

/* ---------- pedido a terceiro (o que você pediu pra alguém) ---------- */
const procPeds = () => T('Config').filter(r => String(r.chave).startsWith('procped|')).map(r => { const v = lerJson(r.valor, null); return v && v.nome ? Object.assign({ grupo: '', st: 'a' }, v, { id: String(r.chave).slice(8) }) : null; }).filter(Boolean);
const procPedVence = a => a.st === 'a' && a.cob && a.cob <= today();
function procPedLinha(a) {
  const hoje = today(), vence = procPedVence(a);
  const info = a.st === 'r' ? `chegou ${dm(a.res || '')}` : `pedido em ${dm(a.ped)} · ${vence ? `<span class="rpvence">${a.cob === hoje ? 'cobrar hoje' : 'cobrar desde ' + dm(a.cob)}</span>` : 'cobrar ' + dm(a.cob)}${a.cobs ? ' · cobrado ' + a.cobs + 'x' : ''}`;
  return `<div class="li"><div class="sp"><b>${e(a.nome)}</b><div class="xs mut">${info}</div></div>
    ${a.st === 'r' ? `<button class="btn sm ghost" data-act="procPedTirar" data-id="${e(a.id)}">Tirar</button>`
      : vence ? `<button class="btn sm" style="background:var(--pos);color:#04251B" data-act="procPedChegou" data-id="${e(a.id)}">Chegou</button><button class="btn sm ghost" data-act="procPedCobrei" data-id="${e(a.id)}">+2 dias</button>`
        : `<button class="btn sm ghost" data-act="procPedChegou" data-id="${e(a.id)}">Chegou</button>`}</div>`;
}
function abaProcPedidos() {
  const todos = procPeds(), ab = todos.filter(a => a.st === 'a'), res = todos.filter(a => a.st === 'r'), nv = ab.filter(procPedVence).length;
  return `<div class="row" style="gap:8px;margin-bottom:10px"><span class="chip">${ab.length} aguardando</span>${nv ? `<span class="chip" style="background:var(--neg)">${nv} pra cobrar hoje</span>` : ''}</div>`
    + (ab.length ? `<div class="card list">${ab.slice().sort((x, y) => (x.cob || '').localeCompare(y.cob || '')).map(procPedLinha).join('')}</div>` : vazio('Nada esperando resposta. Quando pedir algo pra alguém, anote aqui.'))
    + (res.length ? `<div class="lbl" style="margin-top:16px">Resolvidos</div><div class="card list">${res.map(procPedLinha).join('')}</div>` : '')
    + `<button class="btn ghost full" data-act="procPedNovo" style="margin-top:12px">+ Novo pedido</button>`;
}
function folhaProcPed(a) {
  const x = a || { nome: '', grupo: '', ped: today(), cob: addDays(today(), 2) };
  folha(`<h2>${a ? 'Editar pedido' : 'Novo pedido'}</h2><form onsubmit="return false">
  <label class="f">O que está esperando</label><input name="nome" maxlength="80" value="${e(x.nome)}" placeholder="Ex.: Base consolidada de dezembro">
  <label class="f">De quem ou de qual área</label><input name="grupo" maxlength="40" value="${e(x.grupo)}" placeholder="Ex.: Chefe, Dattos">
  <div class="grid2"><div><label class="f">Pedi em</label><input type="date" name="ped" value="${e(x.ped)}"></div><div><label class="f">Cobrar em</label><input type="date" name="cob" value="${e(x.cob)}"></div></div>
  </form><div style="height:16px"></div><button class="btn full" data-act="procPedSalvar" data-id="${e(x.id || '')}">Salvar</button>
  ${a ? `<div style="height:8px"></div><button class="btn danger full" data-act="procPedTirar" data-id="${e(a.id)}">Tirar</button>` : ''}`);
}

/* ---------- telas ---------- */
function linhaProcessoCompleta(p, todos) {
  const { tot, feitas } = procProgresso(p, todos), cor = p.paralelo && p.cor ? p.cor : 'var(--prof)';
  const ag = procAlgumAguardando(p, todos);
  return `<a class="li" href="#/processo/${e(p.id)}" style="align-items:flex-start">
    <div class="sp">
      <b>${p.paralelo && p.cor ? `<i class="dotcor" style="background:${e(p.cor)}"></i>` : ''}${e(p.nome)}</b>
      <div class="xs mut">${tot ? plural(feitas, 'feito', 'feitos') + ' de ' + tot : 'sem tarefas ainda'}</div>
      <div class="bar" style="margin-top:6px"><i style="width:${pct(feitas, tot || 1)}%;background:linear-gradient(90deg,#1F1B19,${e(cor)})"></i></div>
    </div>${ag ? '<span class="agdot on" aria-label="Tem parte aguardando" style="margin-top:4px"></span>' : ''}<span class="mut" style="margin-top:4px">›</span></a>`;
}
function linhaSubprocesso(p, todos) {
  const filhos = procFilhos(p.id, todos), resumo = filhos.length ? plural(filhos.length, 'subprocesso', 'subprocessos') : plural((p.tarefas || []).length, 'tarefa', 'tarefas');
  const ag = procAlgumAguardando(p, todos);
  return `<a class="li sp" href="#/processo/${e(p.id)}"><span class="sp"><b>${e(p.nome)}</b><div class="xs mut">${resumo}</div></span>${ag ? '<span class="agdot on" aria-label="Tem parte aguardando"></span>' : ''}<span class="mut">›</span></a>`;
}
function linhaTarefa(p, t) {
  return `<div class="li">
    <button type="button" class="sp" style="text-align:left;background:none" data-act="procTarefaEditar" data-proc="${e(p.id)}" data-id="${e(t.id)}">
      <b style="${t.feita ? 'text-decoration:line-through;opacity:.6' : ''}">${e(t.nome)}</b>${t.prazo ? `<div class="xs" style="color:var(--neg)">prazo ${dm(t.prazo)}</div>` : ''}</button>
    <button class="agdot ${t.aguardando ? 'on' : ''}" aria-label="Aguardando" data-act="procTarefaAguardar" data-proc="${e(p.id)}" data-id="${e(t.id)}"></button>
    <button class="ck mini ${t.feita ? 'on' : ''}" style="--c:var(--pos)" data-act="procTarefaToggle" data-proc="${e(p.id)}" data-id="${e(t.id)}" aria-label="Marcar"><i>✓</i></button></div>`;
}
function abaProcHoje() {
  const todos = procTodos(), l = procHojeLista(todos);
  return l.length ? `<div class="card list">${l.map(x => `<div class="li">
    <a class="sp" href="#/processo/${e(x.p.id)}"><b>${e(x.t.nome)}</b><div class="xs mut">${e(procTrilha(x.p.id, todos).join(' › '))}</div></a>
    <button class="ck mini" style="--c:var(--pos)" data-act="procTarefaToggle" data-proc="${e(x.p.id)}" data-id="${e(x.t.id)}" aria-label="Marcar"><i>✓</i></button></div>`).join('')}</div>`
    : vazio('Nada pendente hoje. 🙌');
}
function abaProcLista() {
  const todos = procTodos(), normais = procRaizes(todos).filter(p => !p.paralelo), paralelos = procRaizes(todos).filter(p => p.paralelo);
  return `<div class="lbl">Processos</div>`
    + (normais.length ? `<div class="card list">${normais.map(p => linhaProcessoCompleta(p, todos)).join('')}</div>` : '<div class="xs mut" style="padding:0 4px 10px">Nada ainda.</div>')
    + `<button class="btn ghost full" data-act="procNovo">+ Processo</button>
    <p class="xs mut" style="margin:10px 0 0">Toque num processo pra abrir a página dele.</p>`
    + `<div class="lbl" style="margin-top:22px">Projetos paralelos</div>`
    + (paralelos.length ? `<div class="card list">${paralelos.map(p => linhaProcessoCompleta(p, todos)).join('')}</div>` : '<div class="xs mut" style="padding:0 4px 10px">Nada ainda.</div>')
    + `<button class="btn ghost full" data-act="procNovo" data-v="paralelo">+ Processo paralelo</button>
    <p class="xs mut" style="margin:10px 0 16px">Mesma linha, mesma criação de um processo normal — só fica separado, pra diferenciar do que você precisa fazer sempre.</p>`;
}
function abaProcAguardando() {
  const todos = procTodos(), partes = procAguardandoPartes(todos);
  return `<div class="lbl">Partes em aguardo</div>`
    + (partes.length ? `<div class="card list">${partes.map(x => `<div class="li"><a class="sp" href="#/processo/${e(x.id)}"><b>${e(x.trilha[x.trilha.length - 1])}</b><div class="xs mut">${e(x.trilha.join(' › '))}</div></a><button class="btn sm ghost" data-act="${x.act}" data-proc="${e(x.id)}" ${x.tid ? `data-id="${e(x.tid)}"` : ''}>Tirar</button></div>`).join('')}</div>`
      : vazio('Nada marcado como aguardando dentro dos seus processos.'))
    + `<div class="lbl" style="margin-top:20px">Pedidos a terceiros</div>` + abaProcPedidos();
}
function abaRotinaPro() {
  const lado = ST.rotLado === 'w' ? 'w' : 'p';
  const seg = `<div class="tabs prof">${[['p', 'Pessoal'], ['w', 'Profissional']].map(([v, n]) => `<a data-act="procLado" data-v="${v}" class="${v === lado ? 'on' : ''}">${n}</a>`).join('')}</div>`;
  if (lado === 'p') return seg + abaRotinaP();
  procChecarRepeticoes();
  const sub = ST.procSub === 'hoje' ? 'hoje' : 'processos', filtro = !!ST.procAgF;
  const subs = `<div class="row" style="justify-content:space-between;align-items:center">
    <div class="tabs" style="flex:1"><a data-act="procSub" data-v="hoje" class="${sub === 'hoje' ? 'on' : ''}">Hoje</a><a data-act="procSub" data-v="processos" class="${sub === 'processos' ? 'on' : ''}">Processos</a></div>
    <button class="chip ${filtro ? 'on' : ''}" data-act="procAgF" style="margin-left:8px">Aguardando</button></div>`;
  const corpo = filtro ? abaProcAguardando() : sub === 'hoje' ? abaProcHoje() : abaProcLista();
  return seg + subs + corpo;
}
function vProcesso(id) {
  const todos = procTodos(), p = procGet(id, todos);
  if (!p) return topo('Processo', { voltar: true }) + vazio('Esse processo não existe mais.');
  const { tot, feitas } = procProgresso(p, todos), filhos = procFilhos(p.id, todos);
  const cor = p.paralelo && p.cor ? p.cor : 'var(--prof)';
  const repTxt = p.rep ? `Repete a cada ${p.rep.acada} ${UNIDADE_REP[p.rep.periodo] || p.rep.periodo}` : 'Não repete';
  return topo(p.nome, { voltar: true })
    + (p.descricao ? `<p class="sm mut" style="margin-bottom:10px">${e(p.descricao)}</p>` : '')
    + `<div class="bar" style="margin-bottom:6px"><i style="width:${pct(feitas, tot || 1)}%;background:linear-gradient(90deg,#1F1B19,${e(cor)})"></i></div>
    <p class="xs mut" style="margin:0 0 10px">${tot ? feitas + ' de ' + tot + ' feitos' : 'Sem tarefas ainda'} · ${repTxt}</p>
    <div class="row" style="gap:8px;margin-bottom:14px">
      <button class="btn ghost sm" data-act="procEditar" data-id="${e(p.id)}">Editar</button>
      <button class="btn ghost sm ${p.aguardando ? 'on' : ''}" data-act="procAguardar" data-proc="${e(p.id)}">${p.aguardando ? 'Tirar aguardando' : 'Aguardando'}</button>
    </div>
    <details class="dobrinha" open><summary><span class="xs mut">${plural(filhos.length, 'item', 'itens')}</span><i class="seta">›</i></summary>
      <div class="card list">${filhos.length ? filhos.map(f => linhaSubprocesso(f, todos)).join('') : '<div class="xs mut" style="padding:8px 4px">Nada ainda.</div>'}</div></details>
    <details class="dobrinha" open><summary><span>Tarefa</span><b>${(p.tarefas || []).length}</b><i class="seta">›</i></summary>
      <div class="card list">${(p.tarefas || []).length ? (p.tarefas || []).map(t => linhaTarefa(p, t)).join('') : '<div class="xs mut" style="padding:8px 4px">Nada ainda.</div>'}</div></details>
    <div class="row" style="gap:10px;margin:10px 0"><span class="lbl">Adicionar</span>
      <button class="chip" data-act="procTarefaNova" data-proc="${e(p.id)}">Tarefa</button>
      <button class="chip" data-act="procSubNovo" data-proc="${e(p.id)}">Subprocesso</button></div>
    <div class="lbl">Anotações</div>
    <textarea class="campo" rows="3" placeholder="Qualquer nota solta sobre esse processo..." data-on="procAnotacoesOn" data-proc="${e(p.id)}">${e(p.anotacoes || '')}</textarea>
    <div style="height:20px"></div><button class="btn danger full" data-act="procExcluir" data-id="${e(p.id)}">Excluir processo</button><div style="height:16px"></div>`;
}

function folhaProcesso(p, paralelo, pai) {
  p = p || { nome: '', descricao: '', cor: '', paralelo: !!paralelo, pai: pai || '', rep: null };
  const rp = p.rep || {}, comCada = REP_COM_CADA.includes(rp.periodo);
  folha(`<h2>${p.id ? 'Editar processo' : (p.pai ? 'Novo subprocesso' : p.paralelo ? 'Novo processo paralelo' : 'Novo processo')}</h2>
  <form onsubmit="return false">
  <label class="f">Nome</label><input name="nome" maxlength="60" value="${e(p.nome)}" placeholder="Ex.: Cruzar Lyceum x SAP" required>
  <label class="f">Descrição</label><textarea name="descricao" placeholder="Do que se trata">${e(p.descricao || '')}</textarea>
  <label class="f">Cor</label>${corPicks(p.cor || '')}
  <label class="f">Repetir</label>${picks('repperiodo', REP_PERIODOS, rp.periodo || 'nunca')}
  <div data-se="repperiodo" data-v="${REP_COM_CADA.join(',')}" style="${comCada ? '' : 'display:none'};margin-top:10px">
  <label class="f">A cada</label><input name="repacada" inputmode="numeric" value="${e(rp.acada || 1)}" placeholder="1">
  <p class="xs mut" style="margin:6px 0 0">Número de <span data-unidade>${e(UNIDADE_REP[rp.periodo] || '')}</span>. Reaparece desmarcado nesse intervalo.</p></div>
  </form><div style="height:16px"></div>
  <button class="btn full" data-act="procSalvarForm" data-id="${e(p.id || '')}" data-paralelo="${p.paralelo ? '1' : ''}" data-pai="${e(p.pai || '')}">${p.id ? 'Salvar' : 'Criar processo'}</button>
  ${p.id ? `<div style="height:8px"></div><button class="btn danger full" data-act="procExcluir" data-id="${e(p.id)}">Excluir processo</button>` : ''}`);
}
function folhaProcTarefa(procId, t) {
  const x = t || { nome: '', prazo: '', aguardando: false };
  folha(`<h2>${t ? 'Editar tarefa' : 'Nova tarefa'}</h2><form onsubmit="return false">
  <label class="f">Nome</label><input name="nome" maxlength="80" value="${e(x.nome)}" required>
  <label class="f">Prazo (opcional)</label><input type="date" name="prazo" value="${e(x.prazo || '')}">
  <label class="row" style="justify-content:space-between;margin-top:14px"><span>Aguardando</span><input type="checkbox" name="aguardando" ${x.aguardando ? 'checked' : ''}></label></form>
  <div style="height:16px"></div><button class="btn full" data-act="procTarefaSalvar" data-proc="${e(procId)}" data-id="${e(t ? t.id : '')}">Salvar</button>
  ${t ? `<div style="height:8px"></div><button class="btn danger full" data-act="procTarefaExcluir" data-proc="${e(procId)}" data-id="${e(t.id)}">Excluir tarefa</button>` : ''}`);
}

const PROC_ACT = {
  procLado: d => { ST.rotLado = d.v; render(); },
  procSub: d => { ST.procSub = d.v; render(); },
  procAgF: () => { ST.procAgF = !ST.procAgF; render(); },
  procNovo: d => folhaProcesso(null, d.v === 'paralelo'),
  procSubNovo: d => folhaProcesso(null, false, d.proc),
  procEditar: d => folhaProcesso(procGet(d.id)),
  procSalvarForm: d => {
    const f = formDados(), nome = (f.nome || '').trim();
    if (!nome) return toast('Dá um nome pro processo');
    const periodo = f.repperiodo || 'nunca', comCada = REP_COM_CADA.includes(periodo);
    const rep = periodo === 'nunca' ? null : { periodo, acada: comCada ? (parseInt(f.repacada, 10) || 1) : 1, proxima: '' };
    const antes = d.id ? procGet(d.id) : null;
    const v = { nome, descricao: (f.descricao || '').trim(), cor: f.cor || '', paralelo: antes ? !!antes.paralelo : !!d.paralelo, pai: antes ? (antes.pai || '') : (d.pai || ''), aguardando: antes ? !!antes.aguardando : false, rep, tarefas: antes ? (antes.tarefas || []) : [], anotacoes: antes ? (antes.anotacoes || '') : '', criadoEm: antes ? antes.criadoEm : today() };
    procSalvar(d.id || uid('pc'), v); fecharTudo(); render(); toast('Processo salvo');
  },
  procExcluir: d => { procApagar(d.id); fecharTudo(); if (location.hash.indexOf('#/processo/') === 0) location.hash = '#/saude/rotina'; else render(); },
  procAguardar: d => { const p = procGet(d.proc); if (!p) return; procSalvar(p.id, Object.assign({}, p, { aguardando: !p.aguardando })); render(); },
  procAnotacoesOn: (d, el) => { const p = procGet(d.proc); if (!p) return; procSalvar(p.id, Object.assign({}, p, { anotacoes: el.value })); },
  procTarefaNova: d => folhaProcTarefa(d.proc),
  procTarefaEditar: d => { const p = procGet(d.proc); const t = p && (p.tarefas || []).find(x => x.id === d.id); folhaProcTarefa(d.proc, t); },
  procTarefaSalvar: d => {
    const f = formDados(), nome = (f.nome || '').trim(); if (!nome) return toast('Dá um nome');
    const p = procGet(d.proc); if (!p) return;
    const tarefas = (p.tarefas || []).slice();
    if (d.id) { const i = tarefas.findIndex(t => t.id === d.id); if (i >= 0) tarefas[i] = Object.assign({}, tarefas[i], { nome, prazo: f.prazo || '', aguardando: !!f.aguardando }); }
    else tarefas.push({ id: uid('tf'), nome, feita: false, prazo: f.prazo || '', aguardando: !!f.aguardando });
    procSalvar(d.proc, Object.assign({}, p, { tarefas })); fecharTudo(); render(); toast('Tarefa salva');
  },
  procTarefaExcluir: d => { const p = procGet(d.proc); if (!p) return; procSalvar(d.proc, Object.assign({}, p, { tarefas: (p.tarefas || []).filter(t => t.id !== d.id) })); fecharTudo(); render(); },
  procTarefaToggle: d => { const p = procGet(d.proc); if (!p) return; procSalvar(d.proc, Object.assign({}, p, { tarefas: (p.tarefas || []).map(t => t.id === d.id ? Object.assign({}, t, { feita: !t.feita }) : t) })); render(); },
  procTarefaAguardar: d => { const p = procGet(d.proc); if (!p) return; procSalvar(d.proc, Object.assign({}, p, { tarefas: (p.tarefas || []).map(t => t.id === d.id ? Object.assign({}, t, { aguardando: !t.aguardando }) : t) })); render(); },
  /* pedido a terceiro */
  procPedNovo: () => folhaProcPed(),
  procPedEd: d => { const a = procPeds().find(x => x.id === d.id); if (a) folhaProcPed(a); },
  procPedSalvar: d => {
    const f = formDados(), nome = (f.nome || '').trim(); if (!nome) return toast('Escreve o que está esperando');
    const antes = d.id ? lerJson(cfg('procped|' + d.id), {}) : {};
    setCfg('procped|' + (d.id || uid('pp')), JSON.stringify(Object.assign({}, antes, { nome, grupo: (f.grupo || '').trim(), ped: f.ped || today(), cob: f.cob || addDays(today(), 2), st: antes.st || 'a' })));
    fecharTudo(); render();
  },
  procPedChegou: d => { const a = procPeds().find(x => x.id === d.id); if (!a) return; setCfg('procped|' + a.id, JSON.stringify(Object.assign({}, a, { id: undefined, st: 'r', res: today() }))); render(); toast('Resolvido'); },
  procPedCobrei: d => { const a = procPeds().find(x => x.id === d.id); if (!a) return; setCfg('procped|' + a.id, JSON.stringify(Object.assign({}, a, { id: undefined, cob: addDays(today(), 2), cobs: (a.cobs || 0) + 1 }))); render(); toast('Cobrado. Próxima cobrança em 2 dias'); },
  procPedTirar: d => { apaga('Config', { chave: 'procped|' + d.id }); fecharTudo(); render(); }
};
Object.assign(ROTINA_ACT, PROC_ACT);
