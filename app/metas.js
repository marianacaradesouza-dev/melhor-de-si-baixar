/* Metas: não são projetos. Progresso, constância, próxima atualização e de quanto em quanto tempo atualizar. */
const MT_FREQ = [['dia', 'Diária'], ['sem', 'Semanal'], ['mes', 'Mensal'], ['tri', 'Trimestral'], ['sems', 'Semestral'], ['ano', 'Anual'], ['pers', 'Personalizar']];
const MT_UN = [['dia', 'Dia'], ['sem', 'Semana'], ['mes', 'Mês'], ['tri', 'Trimestre'], ['sems', 'Semestre'], ['ano', 'Ano']];
const MT_MESES = { mes: 1, tri: 3, sems: 6, ano: 12 };
const MT_DOW = [[1, 'Seg'], [2, 'Ter'], [3, 'Qua'], [4, 'Qui'], [5, 'Sex'], [6, 'Sáb'], [0, 'Dom']];
const metaDe = p => Object.assign({ medir: 'pct', alvo: '', tem: '', pct: 0, freq: 'mes', dow: 1, dia: +String(p.criado_em || today()).slice(8, 10), mes: +String(p.criado_em || today()).slice(5, 7), n: 1, un: 'mes', hora: '09:00', hist: [] }, lerJson(cfg('meta|' + p.id), {}));
const metaPct = m => Math.max(0, Math.min(100, Math.round(m.medir === 'rs' ? (num(m.alvo) ? num(m.tem) / num(m.alvo) * 100 : 0) : num(m.pct))));
const mtUTC = s => { const [a, b, c] = String(s).split('-').map(Number); return Date.UTC(a, b - 1, c); };
const mtIso = t => new Date(t).toISOString().slice(0, 10);
const mtDias = (a, b) => Math.round((mtUTC(b) - mtUTC(a)) / 864e5);

// datas de atualização a partir do dia em que a meta foi criada, até passar de "ate"
function metaDatas(m, desde, ate) {
  const un = m.freq === 'pers' ? m.un : m.freq, n = m.freq === 'pers' ? Math.max(1, Math.round(num(m.n)) || 1) : 1;
  const out = [], ini = mtUTC(desde), D = 864e5;
  let k = 0, ponto;
  if (un === 'dia') ponto = i => ini + i * n * D;
  else if (un === 'sem') { const p0 = ini + ((+m.dow - new Date(ini).getUTCDay() + 7) % 7) * D; ponto = i => p0 + i * n * 7 * D; }
  else {
    const passo = MT_MESES[un] * n, d0 = new Date(ini), ano = d0.getUTCFullYear();
    const em = i => { const base = passo === 1 ? d0.getUTCMonth() : +m.mes - 1, mm = base + i * passo; return Date.UTC(ano, mm, Math.min(+m.dia || 1, new Date(Date.UTC(ano, mm + 1, 0)).getUTCDate())); };
    let i0 = passo === 1 ? 0 : -Math.ceil(24 / passo);
    while (em(i0) < ini) i0++;
    ponto = i => em(i0 + i);
  }
  while (out.length < 4000) { const t = mtIso(ponto(k++)); out.push(t); if (t > ate) break; }
  return out;
}
// cada atualização vale pra data marcada mais perto dela
function metaConstancia(m, desde) {
  const hoje = today(), datas = metaDatas(m, desde, hoje), feitas = new Set();
  m.hist.forEach(h => { let melhor = 0; datas.forEach((d, i) => { if (Math.abs(mtDias(h.d, d)) < Math.abs(mtDias(h.d, datas[melhor]))) melhor = i; }); feitas.add(datas[melhor]); });
  const vencidas = datas.filter(d => d < hoje || (d === hoje && feitas.has(d)));
  const atualizouHoje = m.hist.some(h => h.d === hoje);
  const prox = datas.find(d => d > hoje || (d === hoje && !atualizouHoje && !feitas.has(d))) || datas[datas.length - 1];
  return { vencidas: vencidas.map(d => ({ d, ok: feitas.has(d) })), prox };
}
function metaRitmo(m) {
  if (m.freq !== 'pers') return (MT_FREQ.find(f => f[0] === m.freq) || [0, ''])[1];
  const n = Math.max(1, Math.round(num(m.n)) || 1), nomes = { dia: ['dia', 'dias'], sem: ['semana', 'semanas'], mes: ['mês', 'meses'], tri: ['trimestre', 'trimestres'], sems: ['semestre', 'semestres'], ano: ['ano', 'anos'] };
  return 'A cada ' + n + ' ' + nomes[m.un][n > 1 ? 1 : 0];
}
const metaBarra = (m, c) => `<div class="row" style="gap:8px"><div class="bar sp"><i style="width:${metaPct(m)}%;background:${e(barraCss(c))}"></i></div><b class="sm">${metaPct(m)}%</b></div>`;
const dmA = d => dm(d) + '/' + d.slice(0, 4);

function vMeta(p) {
  const c = p.cor || corDe(p.id), m = metaDe(p), k = metaConstancia(m, String(p.criado_em || today()).slice(0, 10)), hoje = today();
  const falta = mtDias(hoje, k.prox), ult = m.hist.length ? m.hist[m.hist.length - 1] : null;
  const certas = k.vencidas.filter(x => x.ok).length, its = T('Projetos_Itens').filter(i => i.projeto_id === p.id && (i.tipo === 'tarefa' || i.tipo === 'meta')).sort((a, b) => num(a.ordem) - num(b.ordem));
  const dobra = (ch, rot, l, aberta, nada) => `<details class="dobrinha" data-dobra="${e(ch)}" ${dobraAberta(ch, aberta) ? 'open' : ''}><summary><i class="seta">›</i><span>${rot}</span><b>${l.length}</b></summary>${l.length ? `<div class="card list" data-max7>${l.map(i => itemLinha(i, true, c)).join('')}</div>` : `<div class="xs mut" style="padding:0 4px">${nada}</div>`}</details>`;
  return topo('Meta', { voltar: true }) + `
  ${cfg('fundo|' + p.id) ? `<div class="hero" ${fundoAttr(p.id, c)}></div>` : p.capa_url ? `<div class="hero" data-img="${e(p.capa_url)}"></div>` : ''}
  <div class="row" style="padding:0 6px;margin-bottom:12px">${tileProjeto(Object.assign({}, p, { icone: p.icone === 'capa' ? 'emoji' : p.icone }), 64)}
   <div class="sp"><h1 style="font-size:22px">${e(p.nome)}</h1><div class="sm mut">${e(p.descricao || '')}</div></div>
   <button class="ibtn" data-act="editProjeto" data-id="${e(p.id)}" aria-label="Editar meta">✎</button></div>
  <div class="lbl">Progresso</div><div class="card">
   <div class="big">${metaPct(m)}%</div>${m.medir === 'rs' ? `<div class="sm mut">${brl(num(m.tem))} de ${brl(num(m.alvo))}</div>` : ''}
   <div style="margin:10px 0 14px">${metaBarra(m, c)}</div>
   <button class="btn full" data-act="metaAtualizar" data-id="${e(p.id)}">Atualizar</button>
   ${ult ? `<div class="xs mut" style="margin-top:8px;text-align:center">Última atualização: ${dmA(ult.d)}</div>` : ''}</div>
  <div class="lbl">Constância</div><div class="card">
   ${k.vencidas.length ? `<div class="mtcons">${k.vencidas.slice(-12).map(x => `<i class="${x.ok ? 'ok' : ''}" style="--c:${e(c)}" title="${dmA(x.d)}"></i>`).join('')}</div>
    <div class="sm" style="margin-top:8px">${certas} de ${k.vencidas.length} ${k.vencidas.length === 1 ? 'atualização em dia' : 'atualizações em dia'}</div>` : '<div class="sm mut">Começa a contar na primeira data marcada.</div>'}</div>
  <div class="lbl">Próxima atualização</div><div class="card">
   <div class="row"><div class="sp"><b>${dmA(k.prox)}</b><div class="xs mut">${falta === 0 ? 'é hoje' : falta === 1 ? 'amanhã' : 'daqui a ' + falta + ' dias'}</div></div><span class="sm mut">${metaRitmo(m)}</span></div>
   <div class="xs mut" style="margin-top:10px">🔔 ${e(m.hora)} · “Ei, não esquece de mim, ainda precisamos alcançar: ${e(p.nome)}”</div></div>
  <div class="lbl">Tarefas <button data-act="novoItem" data-id="${e(p.id)}" data-v="tarefa">+ adicionar</button></div>
  ${its.length ? dobra(p.id + '|tarefa|p', 'Pendentes', its.filter(i => !B(i.feito)), true, 'Nada pendente 🙌') + dobra(p.id + '|tarefa|c', 'Concluídas', its.filter(i => B(i.feito)), false, 'O que você marcar ✓ desce pra cá.') : '<div class="xs mut" style="padding:0 4px">Nada ainda.</div>'}
  <div style="height:16px"></div><button class="btn sm danger full" data-act="lixoProjeto" data-id="${e(p.id)}">Excluir meta</button><div style="height:16px"></div>`;
}

function folhaMeta(p) {
  const novo = !p;
  p = p || { cor: VIVID[projetosVivos().length % 8], emoji: '🎯', icone: 'emoji', criado_em: today() };
  const m = metaDe(p);
  folha(`<h2>${novo ? 'Nova meta' : 'Editar meta'}</h2><form class="metaform" onsubmit="return false">
  <label class="f">Nome</label><input name="nome" value="${e(p.nome || '')}" placeholder="Ex.: Viagem pra Dubai" required>
  <label class="f">Descrição (opcional)</label><input name="descricao" value="${e(p.descricao || '')}">
  <label class="f">Ícone</label>${emojiPicks(p.emoji)}
  <label class="f">Cor</label>${corPicks(p.cor)}
  <label class="f">Como medir o progresso</label>${picks('medir', [['pct', 'Porcentagem'], ['rs', 'Dinheiro']], m.medir)}
  <div data-mq="rs" class="grid2"><div><label class="f">Quanto preciso (R$)</label><input name="alvo" inputmode="decimal" value="${e(m.alvo)}"></div><div><label class="f">Quanto já tenho (R$)</label><input name="tem" inputmode="decimal" value="${e(m.tem)}"></div></div>
  <label class="f">De quanto em quanto tempo vou atualizar</label>${picks('freq', MT_FREQ, m.freq)}
  <div data-mq="pers"><label class="f">A cada</label><div class="grid2"><input name="n" inputmode="numeric" value="${e(m.n)}"><select name="un">${MT_UN.map(([v, t]) => `<option value="${v}" ${m.un === v ? 'selected' : ''}>${t}</option>`).join('')}</select></div></div>
  <div data-mq="dow"><label class="f">Dia da semana</label>${picks('dow', MT_DOW, m.dow)}</div>
  <div data-mq="mes"><label class="f">A partir de qual mês</label><select name="mes">${MESES.map((t, i) => `<option value="${i + 1}" ${+m.mes === i + 1 ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
  <div data-mq="dia"><label class="f">Dia de referência (1 a 31)</label><input name="dia" inputmode="numeric" value="${e(m.dia)}"></div>
  <label class="f">Horário do aviso</label><input type="time" name="hora" value="${e(m.hora)}">
  <div style="height:16px"></div><button class="btn full" data-act="salvarMeta" data-id="${e(p.id || '')}">${novo ? 'Criar' : 'Salvar'}</button></form>`);
  pintaMeta();
}
// mostra só os campos que valem pra escolha feita
function pintaMeta() {
  const f = $('.metaform'); if (!f) return;
  const v = n => (f.querySelector(`[name="${n}"]`) || {}).value;
  const freq = v('freq'), un = freq === 'pers' ? v('un') : freq, n = freq === 'pers' ? num(v('n')) || 1 : 1;
  const ver = { rs: v('medir') === 'rs', pers: freq === 'pers', dow: un === 'sem', dia: !!MT_MESES[un], mes: !!MT_MESES[un] && MT_MESES[un] * n > 1 };
  f.querySelectorAll('[data-mq]').forEach(el => { el.style.display = ver[el.dataset.mq] ? '' : 'none'; });
}
['input', 'change', 'click'].forEach(t => document.addEventListener(t, ev => { if (ev.target.closest && ev.target.closest('.metaform')) setTimeout(pintaMeta); }));

const METAS_ACT = {
  salvarMeta: d => {
    const f = formDados(); if (!f.nome.trim()) return toast('Dá um nome');
    const base = d.id ? T('Projetos').find(p => p.id === d.id) : { id: uid('p'), modelo: 'branco', tipo: 'meta', icone: 'emoji', status: 'ativo', lembrete: '', na_inicial: true, criado_em: today(), excluido_em: '' };
    const antes = metaDe(base);
    const m = Object.assign({}, antes, { medir: f.medir, alvo: f.alvo, tem: f.tem, freq: f.freq, n: Math.max(1, Math.round(num(f.n)) || 1), un: f.un, dow: +f.dow, mes: +f.mes, dia: Math.max(1, Math.min(31, Math.round(num(f.dia)) || 1)), hora: f.hora || '09:00' });
    put('Projetos', Object.assign({}, base, { nome: f.nome.trim(), descricao: f.descricao, emoji: f.emoji, cor: f.cor }));
    setCfg('meta|' + base.id, JSON.stringify(m));
    fecharTudo(); location.hash = '#/projeto/' + base.id; render();
  },
  metaAtualizar: d => {
    const p = T('Projetos').find(x => x.id === d.id), m = metaDe(p), rs = m.medir === 'rs';
    folha(`<h2>Atualizar ${e(p.nome)}</h2><form onsubmit="return false">
    <label class="f">${rs ? 'Quanto você já tem (R$)' : 'Quanto já andou (0 a 100%)'}</label><input name="valor" inputmode="decimal" value="${e(rs ? m.tem : m.pct)}">
    <div style="height:16px"></div><button class="btn full" data-act="metaSalvarValor" data-id="${e(p.id)}">Salvar</button></form>`);
  },
  metaSalvarValor: d => {
    const p = T('Projetos').find(x => x.id === d.id), m = metaDe(p), v = String(formDados().valor || '').trim();
    if (!v) return toast('Escreve o valor');
    if (m.medir === 'rs') m.tem = v; else m.pct = Math.max(0, Math.min(100, num(v)));
    m.hist = m.hist.filter(h => h.d !== today()).concat({ d: today(), p: metaPct(m) });
    setCfg('meta|' + p.id, JSON.stringify(m)); fecharTudo(); render(); toast('Meta atualizada');
  }
};
