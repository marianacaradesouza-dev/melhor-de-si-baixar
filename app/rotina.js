/* Rotina do dia, carinhas (como está sendo o dia) e a análise das duas.
   Tudo fica na aba Config da planilha, que o app de widgets também lê e grava:
   rot|<id> item · rotf|<data>|<id> feito · imp|<data>|<id> imprevisto · ck|<data>|<m|t|n> carinhas · rot_cfg avisos. */
const ROT_SEM = [['seg', 'Seg'], ['ter', 'Ter'], ['qua', 'Qua'], ['qui', 'Qui'], ['sex', 'Sex'], ['sab', 'Sáb'], ['dom', 'Dom']];
const ROT_BLOCOS = [['🌅 Manhã', 'm'], ['☀️ Tarde', 't'], ['🌙 Noite', 'n']];
const HAB_PERIODOS = [['m', 'Manhã'], ['t', 'Tarde'], ['n', 'Noite']];
const periodoDe = h => h < '12:00' ? 'm' : h < '19:00' ? 't' : 'n';
const CK_PERIODOS = [['m', '🌅 Manhã'], ['t', '☀️ Tarde'], ['n', '🌙 Noite']];
const CK_PERGUNTAS = {
  dia: ['Como foi o dia', ['😞', '😐', '🙂', '🤩'], ['Ruim', 'Normal', 'Bom', 'Foda']],
  sono: ['Sono', ['🥱', '😐', '😄'], ['Só o pó', 'Mais ou menos', 'Dormi bem']],
  energia: ['Energia', ['🪫', '😮‍💨', '🔋'], ['Acabou', 'Pela metade', 'Cheia']],
  estresse: ['Estresse', ['😌', '😬', '🤯'], ['De boa', 'Puxado', 'Estourando']]
};
const rotCfg = () => Object.assign({ m: '08:00', t: '14:00', n: '21:00', carinhas: true, avisar: true }, lerJson(cfg('rot_cfg'), {}));
const rotGuardados = () => T('Config').filter(r => String(r.chave).startsWith('rot|')).map(r => { const v = lerJson(r.valor, null); return v && v.n ? Object.assign({}, v, { id: String(r.chave).slice(4) }) : null; })
  .filter(Boolean);
// hábito com período entra na Rotina sozinho (a não ser que ela já tenha um item ligado a ele)
function rotDeHabitos() {
  const ligados = new Set(rotGuardados().map(i => i.hab).filter(Boolean));
  return habitosAtivos().filter(h => h.periodo && !ligados.has(h.id)).map(h => ({ id: h.id, hab: h.id, n: h.nome, h: h.horario || '', p: h.periodo,
    d: h.frequencia === 'semana' ? String(h.dias_semana || '').split(',').map(s => s.trim()).filter(Boolean) : [], auto: true, desde: String(h.criado_em || '').slice(0, 10) }));
}
const rotItens = () => rotGuardados().concat(rotDeHabitos()).sort((a, b) => a.h.localeCompare(b.h) || a.n.localeCompare(b.n));
const rotBloco = i => i.auto ? i.p : periodoDe(i.h);
const rotItem = id => rotItens().find(i => i.id === id);
/* contagem de dias: i.c = {t:'r' (faltam) | 'c' (dia N), i: início, f: data final} */
// evento (i.dt) vale só na data dele
const rotNaData = (i, ds) => i.dt ? ds === i.dt : !i.c || (ds <= i.c.f && (!i.c.i || ds >= i.c.i));
const rotDiasEntre = (a, b) => Math.round((parse(b) - parse(a)) / 86400000);
function rotNome(i, ds) {
  if (!i.c || !rotNaData(i, ds)) return i.n;
  const cresce = i.c.t === 'c', n = cresce ? rotDiasEntre(i.c.i, ds) + 1 : rotDiasEntre(ds, i.c.f);
  if (!/\bX\b/.test(i.n)) return i.n + ' · ' + (cresce ? 'dia ' + n : (n === 1 ? 'falta 1 dia' : 'faltam ' + n + ' dias'));
  let t = i.n;
  if (n === 1) t = t.replace(/\bFaltam( +X\b)/, 'Falta$1').replace(/\bfaltam( +X\b)/, 'falta$1').replace(/\bX dias\b/, 'X dia');
  return t.replace(/\bX\b/, n);
}
// "X vezes por semana": batida a meta, o hábito só aparece nos dias em que foi feito
const rotSobra = i => { const h = i.auto && rotHabito(i); return h && h.frequencia === 'vezes' ? h : null; };
const rotNoDia = (i, ds) => (!i.d || !i.d.length || i.d.includes(DOW[parse(ds).getDay()])) && rotNaData(i, ds)
  && !(rotSobra(i) && !feito(i.hab, ds) && bateuSemana(rotSobra(i), ds));
const rotHabito = i => i.hab && T('Habitos').find(h => h.id === i.hab);
const rotFeito = (i, ds) => rotHabito(i) ? feito(i.hab, ds) : B(cfg('rotf|' + ds + '|' + i.id));
function rotMarcar(i, ds, v) {
  setCfg('rotf|' + ds + '|' + i.id, v ? '1' : '0');
  if (rotHabito(i)) marcarHabito(i.hab, ds, v);
}
const rotDataDe = dia => semanaDe(today()).find(d => DOW[parse(d).getDay()] === dia);

function linhaRotina(i, ds) {
  const ok = rotFeito(i, ds), hoje = today(), imp = imprevisto(i.id, ds), h = rotHabito(i);
  const sub = [i.area === 't' ? 'Profissional' : i.area === 'p' ? 'Pessoal' : '', i.fim ? 'até ' + e(i.fim) : '', imp ? `<span class="rimp">! ${e(imp.c)}</span>` : i.auto ? '↔ hábito' : h ? '↔ ligado ao hábito' : ''].filter(Boolean).join(' · ');
  return `<div class="li rli ${ok ? 'feito' : ''}">
    <button class="rtx" data-act="rotEditar" data-id="${e(i.id)}"><b>${e(i.h)}</b><span><span class="rn">${e(rotNome(i, ds))}</span>${sub ? `<small>${sub}</small>` : ''}</span></button>
    ${ds > hoje ? '' : `${ok ? '' : `<button class="impb rimpb ${imp ? 'on' : ''}" data-act="impAbrir" data-id="${e(i.id)}" data-d="${ds}" aria-label="Registrar imprevisto"><i>!</i></button>`}
    <button class="ck mini ${ok ? 'on' : ''}" style="--c:${ok ? 'var(--pos)' : '#FF4F5E'}" data-act="rotCheck" data-id="${e(i.id)}" data-d="${ds}" aria-label="Marcar"><i>✓</i></button>`}</div>`;
}
// com o acesso de desenvolvedora, a Rotina ganha o seletor Pessoal | Profissional (rotinapro.js)
const abaRotina = () => typeof rotProOn === 'function' && rotProOn() ? abaRotinaPro() : abaRotinaP();
function abaRotinaP() {
  const hoje = today(), dia = ST.rotDia || DOW[parse(hoje).getDay()], ds = rotDataDe(dia);
  const todos = rotItens(), lista = todos.filter(i => rotNoDia(i, ds)), nf = lista.filter(i => rotFeito(i, ds)).length;
  const c = rotCfg();
  const chips = `<div class="rdias">${ROT_SEM.map(([d, n]) => `<button class="chip ${d === dia ? 'on' : ''}" data-act="rotDia" data-v="${d}">${n}</button>`).join('')}</div>`;
  const barra = lista.length && ds <= hoje ? `<div class="rprog"><b>${nf} de ${lista.length}</b><span>${ds === hoje ? 'feitos hoje' : 'feitos'}</span><div class="bar"><i style="width:${pct(nf, lista.length)}%;background:var(--pos)"></i>${(c => c ? `<u style="width:${pct(c, lista.length)}%"></u>` : '')(lista.filter(i => !rotFeito(i, ds) && imprevisto(i.id, ds)).length)}</div></div>` : '';
  const blocos = ROT_BLOCOS.map(([n, a]) => { const x = lista.filter(i => rotBloco(i) === a); return x.length ? `<div class="lbl">${n}</div><div class="card list${quad('rot')}">${x.map(i => linhaRotina(i, ds)).join('')}</div>` : ''; }).join('');
  return chips + barra + (lista.length ? modoBt('rot') + blocos : vazio(todos.length ? 'Nada na rotina nesse dia.' : 'Monte sua rotina: o que você faz e a que horas.'))
    + `<button class="btn ghost full" data-act="rotNovo">+ Adicionar na rotina</button>
    ${rotProximos(todos)}
    ${agendaSecao(ds)}
    <div class="lbl">Avisos no celular</div><div class="card">
    <label class="row" style="justify-content:space-between"><span>Pop-up no horário de cada item</span><input type="checkbox" ${c.avisar ? 'checked' : ''} data-on="rotCfg" data-f="avisar"></label>
    <label class="row" style="justify-content:space-between;margin-top:12px"><span>Carinhas (como está o dia)</span><input type="checkbox" ${c.carinhas ? 'checked' : ''} data-on="rotCfg" data-f="carinhas"></label>
    <div class="grid2 ckh" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:6px">${CK_PERIODOS.map(([k, n]) => `<div><label class="f">${n}</label><input type="time" value="${e(c[k])}" data-on="rotCfg" data-f="${k}"></div>`).join('')}</div>
    <p class="xs mut" style="margin:10px 0 0">Os pop-ups chegam pelo próprio app, no celular.</p></div><div style="height:16px"></div>`;
}
// eventos depois desta semana não têm dia nos botões de cima: ficam listados aqui
function rotProximos(todos) {
  const fim = semanaDe(today()).slice(-1)[0];
  const l = todos.filter(i => i.dt && i.dt > fim).sort((a, b) => (a.dt + a.h).localeCompare(b.dt + b.h));
  return l.length ? `<div class="lbl">Próximos eventos</div><div class="card list">${l.map(i => `<div class="li rli"><button class="rtx" data-act="rotEditar" data-id="${e(i.id)}"><b>${dm(i.dt)}</b><span><span class="rn">${e(i.n)}</span><small>${e(i.h)}${i.fim ? ' até ' + e(i.fim) : ''}</small></span></button></div>`).join('')}</div>` : '';
}
const ROT_TIPOS = [['e', 'Evento', 'Marcados na agenda'], ['c', 'Contagem', 'Faltam X dias'], ['r', 'Rotina', 'Dia a dia']];
const ROT_UTEIS = ['seg', 'ter', 'qua', 'qui', 'sex'];
const rotRepDe = d => !d || !d.length || d.length === 7 ? 'todo' : d.length === 5 && ROT_UTEIS.every(x => d.includes(x)) ? 'uteis' : 'escolher';
function folhaRotina(i, noPilar) {
  const x = i || { h: '', n: '', d: [], hab: '' };
  const tipo = x.dt ? 'e' : x.c ? 'c' : 'r', ct = (x.c && x.c.t) || 'r', rep = rotRepDe(x.d);
  const dias = x.d && x.d.length ? x.d : ROT_SEM.map(([d]) => d);
  const pilar = noPilar || pilarDoItem(x, pilarIds());
  const dsDia = rotDataDe(ST.rotDia || DOW[parse(today()).getDay()]), dtPadrao = dsDia > today() ? dsDia : today();
  const botoes = (act, lista, atual, classe) => `<div class="rseg ${classe || ''}">${lista.map(([v, n, desc]) => `<button type="button" class="chip ${v === atual ? 'on' : ''}" data-act="${act}" data-v="${v}">${n}${desc ? `<small>${desc}</small>` : ''}</button>`).join('')}</div>`;
  const so = (tipos, html) => `<div data-so="${tipos}" ${tipos.includes(tipo) ? '' : 'hidden'}>${html}</div>`;
  folha(`<h2>${i ? 'Editar item' : 'Novo na rotina'}</h2>
  <form onsubmit="return false" data-rot>
  <label class="f">Tipo</label><input type="hidden" name="tipo" value="${tipo}">${botoes('rotTipo', ROT_TIPOS, tipo, 'rtipos')}
  <label class="f">Nome</label><input name="n" maxlength="40" value="${e(x.n)}" placeholder="${tipo === 'c' ? 'Ex.: Faltam X dias pro fim do ano' : tipo === 'e' ? 'Ex.: Dentista' : 'Ex.: Arrumar a cama'}">
  ${so('r', `<label class="f">Escolher hábito (opcional)</label><select name="hab" data-on="rotHab"><option value="">Nenhum</option>${habitosAtivos().map(h => `<option value="${e(h.id)}" ${x.hab === h.id ? 'selected' : ''}>${e(h.emoji || '')} ${e(h.nome)}</option>`).join('')}</select>`)}
  ${so('c', `<label class="f">Contar (o X do nome vira o número)</label><input type="hidden" name="ct" value="${ct}">${botoes('rotCont', [['r', 'Quantos faltam'], ['c', 'Em que dia está']], ct)}
    <div class="rci" ${ct === 'c' ? '' : 'hidden'}><label class="f">Começa em (dia 1)</label><input type="date" name="ci" value="${e((x.c && x.c.i) || today())}"></div>
    <label class="f">Data final</label><input type="date" name="cf" value="${e((x.c && x.c.f) || today().slice(0, 4) + '-12-31')}">`)}
  ${so('e', `<label class="f">Data</label><input type="date" name="dt" value="${e(x.dt || dtPadrao)}">`)}
  <div class="grid2"><div><label class="f">Início</label><input type="time" name="h" value="${e(x.h)}"></div><div><label class="f">Fim</label><input type="time" name="fim" value="${e(x.fim || '')}"></div></div>
  ${so('rc', `<label class="f">Repetir</label><input type="hidden" name="rep" value="${rep}">${botoes('rotRep', [['todo', 'Todo dia'], ['uteis', 'Seg a sex'], ['escolher', 'Escolher']], rep)}
    <div class="chips rdesc" ${rep === 'escolher' ? '' : 'hidden'}>${ROT_SEM.map(([d, n]) => `<button type="button" class="chip big-chip ${dias.includes(d) ? 'on' : ''}" data-act="rotPickDia" data-v="${d}">${n}</button>`).join('')}</div>`)}
  ${meuCaveira() && pilaresOn() ? `<details class="rmais" ${x.pilar ? 'open' : ''}><summary>Mais opções</summary><label class="f">Pilar (Modo caveira)</label>${picks('pilar', [['', 'Nenhum'], ...pilarChips()], pilar)}</details>` : ''}
  </form><div style="height:16px"></div><button class="btn full" data-act="rotSalvar" data-id="${e(x.id || '')}">Salvar</button>
  ${i ? `<div style="height:8px"></div><button class="btn danger full" data-act="rotTirar" data-id="${e(x.id)}">Tirar da rotina</button>` : ''}`);
}
// marca o botão tocado e guarda a escolha no campo escondido
function rotEscolher(el, campo) {
  const f = el.closest('form'); f.elements[campo].value = el.dataset.v;
  el.parentElement.querySelectorAll('.chip').forEach(b => b.classList.toggle('on', b === el));
  return f;
}
function rotMostrarTipo(f, tipo) {
  f.querySelectorAll('[data-so]').forEach(el => { el.hidden = !el.dataset.so.includes(tipo); });
  f.elements.n.placeholder = tipo === 'c' ? 'Ex.: Faltam X dias pro fim do ano' : tipo === 'e' ? 'Ex.: Dentista' : 'Ex.: Arrumar a cama';
}
// escreveu "Faltam X dias": vira contagem sozinho
document.addEventListener('input', ev => {
  const f = ev.target.form;
  if (!f || !f.hasAttribute('data-rot') || ev.target.name !== 'n' || f.elements.tipo.value !== 'r' || !/\bX dias?\b/i.test(ev.target.value)) return;
  rotEscolher(f.querySelector('[data-act=rotTipo][data-v=c]'), 'tipo'); rotMostrarTipo(f, 'c');
});
const ROTINA_ACT = {
  rotDia: d => { ST.rotDia = d.v; render(); },
  rotNovo: () => folhaRotina(),
  rotEditar: d => { const i = rotItem(d.id); if (i && i.auto) folhaHabito(rotHabito(i)); else folhaRotina(i); },
  rotPickDia: (d, el) => el.classList.toggle('on'),
  rotTipo: (d, el) => rotMostrarTipo(rotEscolher(el, 'tipo'), d.v),
  rotCont: (d, el) => { rotEscolher(el, 'ct').querySelector('.rci').hidden = d.v !== 'c'; },
  rotRep: (d, el) => { rotEscolher(el, 'rep').querySelector('.rdesc').hidden = d.v !== 'escolher'; },
  rotCheck: d => { const i = rotItem(d.id); if (!i) return; rotMarcar(i, d.d, !rotFeito(i, d.d)); render(); },
  rotSalvar: d => {
    const f = formDados(), n = f.n.trim(), tipo = f.tipo;
    if (!n) return toast('Escreve o nome');
    if (!f.h) return toast('Escolhe o horário de início');
    if (f.fim && f.fim <= f.h) return toast('O fim precisa ser depois do início');
    const antes = d.id ? lerJson(cfg('rot|' + d.id), {}) : { desde: today() };
    let dias = [];
    if (tipo !== 'e') {
      dias = f.rep === 'uteis' ? ROT_UTEIS : f.rep === 'escolher' ? $$('.sheet [data-act=rotPickDia].on').map(el => el.dataset.v) : [];
      if (f.rep === 'escolher' && !dias.length) return toast('Escolhe pelo menos um dia');
    }
    const v = { h: f.h, n, d: dias.length === 7 ? [] : dias, hab: tipo === 'r' ? f.hab : tipo === 'c' ? antes.hab || '' : '' };
    if (f.fim) v.fim = f.fim;
    if (antes.desde) v.desde = antes.desde;
    if (antes.area) v.area = antes.area;
    if (antes.ev !== undefined && tipo === 'e') v.ev = antes.ev;
    const pilar = f.pilar !== undefined ? f.pilar : antes.pilar;
    if (pilar !== undefined) v.pilar = pilar;
    if (tipo === 'e') {
      if (!f.dt) return toast('Escolhe a data');
      if (f.dt < today() && f.dt !== antes.dt) return toast('Essa data já passou');
      v.dt = f.dt;
    }
    if (tipo === 'c') {
      const ini = f.ct === 'c' ? f.ci || today() : (antes.c && antes.c.i) || today();
      if (!f.cf) return toast('Escolhe a data final');
      if (f.cf < ini) return toast('A data final já passou');
      v.c = { t: f.ct, i: ini, f: f.cf };
    }
    setCfg('rot|' + (d.id || uid('rt')), JSON.stringify(v));
    fecharTudo(); render(); toast('Rotina salva');
  },
  rotTirar: d => { apaga('Config', { chave: 'rot|' + d.id }); fecharTudo(); render(); }
};
const ROTINA_ON = {
  // escolheu um hábito: o nome, o horário e os dias vêm dele
  rotHab: (d, el) => {
    const h = T('Habitos').find(x => x.id === el.value), f = el.form; if (!h) return;
    f.elements.n.value = String(h.nome).slice(0, 40);
    if (h.horario) f.elements.h.value = h.horario;
    if (h.frequencia === 'semana') {
      const dias = String(h.dias_semana || '').split(',').map(s => s.trim()).filter(Boolean);
      if (dias.length) {
        rotEscolher(f.querySelector('[data-act=rotRep][data-v=escolher]'), 'rep'); f.querySelector('.rdesc').hidden = false;
        f.querySelectorAll('[data-act=rotPickDia]').forEach(b => b.classList.toggle('on', dias.includes(b.dataset.v)));
      }
    }
  },
  rotCfg: (d, el) => { const c = rotCfg(); c[d.f] = el.type === 'checkbox' ? el.checked : (el.value || c[d.f]); setCfg('rot_cfg', JSON.stringify(c)); } };

/* ---------- análise ---------- */
function ckRespostas(dias) {
  const no = new Set(dias), out = [];
  T('Config').forEach(r => { const [k, d, p] = String(r.chave).split('|'); if (k !== 'ck' || !no.has(d)) return; const v = lerJson(r.valor, null); if (v) out.push(Object.assign({}, v, { data: d, p })); });
  return out;
}
const media = a => a.reduce((t, v) => t + v, 0) / a.length;
const valores = (rs, k) => rs.map(r => +r[k]).filter(v => v > 0);
function graficoPeriodo(p, nome, rs, dias) {
  const doP = rs.filter(r => r.p === p);
  if (!doP.length) return `<div class="lbl">${nome}</div><div class="card"><div class="sm mut">Sem respostas nesse período.</div></div>`;
  const porDia = {}; doP.forEach(r => porDia[r.data] = r);
  // muitos dias viram blocos, pra caber na largura
  const passo = Math.max(1, Math.ceil(dias.length / 31)), cols = [];
  for (let i = 0; i < dias.length; i += passo) { const v = valores(dias.slice(i, i + passo).map(d => porDia[d]).filter(Boolean), 'dia'); cols.push({ d: dias[i], v: v.length ? media(v) : 0 }); }
  const cor = ['#FF4F5E', '#FF8A3D', '#FFB703', '#7FD8B0'];
  const barras = `<div class="ckg">${cols.map(c => `<i style="height:${c.v ? c.v / 4 * 100 : 4}%;background:${c.v ? cor[Math.round(c.v) - 1] : 'var(--line)'}" title="${dm(c.d)}"></i>`).join('')}</div>
    <div class="row xs mut" style="justify-content:space-between"><span>${dm(cols[0].d)}</span><span>${cols.length > 1 ? dm(dias[dias.length - 1]) : ''}</span></div>`;
  const linhas = ['dia', 'energia', 'estresse', 'sono'].map(k => {
    const v = valores(doP, k); if (!v.length) return '';
    const [titulo, caras, nomes] = CK_PERGUNTAS[k], m = media(v), i = Math.round(m) - 1;
    return `<div class="row sm" style="margin-top:10px"><span style="font-size:19px">${caras[i]}</span><span class="sp">${k === 'dia' ? 'O dia' : titulo}</span><b>${nomes[i]}</b></div>`;
  }).join('');
  return `<div class="lbl">${nome} <span class="mut sm">${plural(doP.length, 'resposta', 'respostas')}</span></div><div class="card">${barras}${linhas}</div>`;
}
function ckDescobertas(rs) {
  const porData = {};
  rs.forEach(r => (porData[r.data] = porData[r.data] || []).push(r));
  const D = Object.entries(porData).map(([data, l]) => ({ data, dia: valores(l, 'dia'), sono: valores(l, 'sono')[0] || 0, est: valores(l, 'estresse') })).filter(x => x.dia.length);
  const nota = l => media(l.map(x => media(x.dia)));
  const frases = [];
  const bem = D.filter(x => x.sono === 3), mal = D.filter(x => x.sono === 1 || x.sono === 2);
  if (bem.length >= 3 && mal.length >= 3) { const dif = nota(bem) - nota(mal); frases.push(Math.abs(dif) < .25 ? 'Seu sono quase não mudou a nota do dia.' : dif > 0 ? 'Quando você dorme bem, o dia costuma ser melhor.' : 'Curioso: seus dias foram melhores quando o sono não foi tão bom.'); }
  const E = D.filter(x => x.est.length), com = E.filter(x => T('Treino_Registro').some(t => String(t.data) === x.data)), sem = E.filter(x => !com.includes(x));
  if (com.length >= 3 && sem.length >= 3) { const dif = media(com.map(x => media(x.est))) - media(sem.map(x => media(x.est))); frases.push(Math.abs(dif) < .25 ? 'Treinar não mudou muito seu estresse.' : dif < 0 ? 'Nos dias de treino o estresse é menor.' : 'Nos dias de treino o estresse foi maior.'); }
  const sem7 = {};
  E.forEach(x => (sem7[DOW[parse(x.data).getDay()]] = sem7[DOW[parse(x.data).getDay()]] || []).push(media(x.est)));
  const pesados = Object.entries(sem7).filter(([, v]) => v.length >= 2).map(([d, v]) => [d, media(v)]).sort((a, b) => b[1] - a[1]);
  if (pesados.length >= 3 && pesados[0][1] >= 1.5) frases.push(`Seu dia mais pesado tem sido ${DOWL[pesados[0][0]].toLowerCase()}.`);
  return `<div class="lbl">O que dá pra notar</div><div class="card">${frases.length ? frases.map(f => `<p class="sm" style="margin:6px 0">${f}</p>`).join('') : '<div class="sm mut">Responda as carinhas por alguns dias que aqui aparecem os padrões.</div>'}</div>`;
}
function contaRotina(dias) {
  const itens = rotItens(), marcas = {};
  T('Config').forEach(r => { if (String(r.chave).startsWith('rotf|')) marcas[r.chave] = B(r.valor); });
  const datas = Object.keys(marcas).map(k => k.split('|')[1]).sort();
  let plan = 0, fz = 0;
  dias.forEach(d => itens.forEach(i => { const ini = i.auto ? i.desde : datas[0]; if (!rotNoDia(i, d) || !ini || d < ini) return; plan++; if (rotHabito(i) ? feito(i.hab, d) : marcas['rotf|' + d + '|' + i.id]) fz++; }));
  return { itens, plan, fz };
}
function anaRotina(dias) {
  const { itens, plan, fz } = contaRotina(dias), rs = ckRespostas(dias);
  return (itens.length ? rosca(pct(fz, plan), `${fz} de ${plan} itens da rotina`) : vazio('Monte sua rotina em Saúde pra ver o que está cumprindo.'))
    + CK_PERIODOS.map(([p, n]) => graficoPeriodo(p, n, rs, dias)).join('') + ckDescobertas(rs);
}
