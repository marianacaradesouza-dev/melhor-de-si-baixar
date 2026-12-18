/* Rotina profissional: seletor Tudo | Pessoal | Profissional, repetição mensal, fechamento com etapas,
   Aguardando, Manual da área e fechamento do dia. Por enquanto só aparece pra conta de desenvolvedora.
   Fica tudo na aba Config, em chaves que o app de widgets não lê (não começam com "rot|"):
   rotp|<id> item · rotpf|<data ou mês>|<id> feito · rotpmv|<id> passado pra amanhã · rotpsk|<data>|<id> tirado do dia
   rotpnota|<data> lembrete do dia anterior · rotp_cfg fechamento do dia
   fech_cfg dia de fechamento · fech|<id> etapa · fechf|<mês>|<id> feita · fer_extra feriados da cidade
   rotpag|<id> aguardando · rotpman|<id> processo do manual. */
const esc = s => e(s);
const rotProOn = () => typeof CONTAS !== 'undefined' && CONTAS.libera('rotinapro'); // liga na área Liberações (a desenvolvedora sempre vê)

/* ---------- dias úteis ---------- */
function rpPascoa(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), g = Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * (b % 4) + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451), mes = Math.floor((h + l - 7 * m + 114) / 31), dia = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(y, mes - 1, dia);
}
// feriados nacionais, sexta-feira santa e os que ela escreve em "feriados da cidade" (dd/mm)
function rpFeriados(y) {
  const s = new Set(['01-01', '04-21', '05-01', '09-07', '10-12', '11-02', '11-15', '12-25']);
  if (y >= 2024) s.add('11-20');
  const sexta = rpPascoa(y); sexta.setDate(sexta.getDate() - 2); s.add(ymd(sexta).slice(5));
  String(cfg('fer_extra') || '').split(/[,;\s]+/).forEach(t => { const m = t.match(/^(\d{1,2})\/(\d{1,2})$/); if (m) s.add(pad(+m[2]) + '-' + pad(+m[1])); });
  return s;
}
const rpFeriado = ds => rpFeriados(+ds.slice(0, 4)).has(ds.slice(5));
const rpUtil = ds => { const w = parse(ds).getDay(); return w > 0 && w < 6 && !rpFeriado(ds); };
const rpFimMes = mes => { const [y, m] = mes.split('-').map(Number); return ymd(new Date(y, m, 0)); };
function rpAteUtil(ds, dir) { for (let k = 0; k < 15 && !rpUtil(ds); k++) ds = addDays(ds, dir); return ds; }
function rpNUtil(mes, n) {
  let ds = mes + '-01', c = 0;
  for (let k = 0; k < 32 && ds.slice(0, 7) === mes; k++, ds = addDays(ds, 1)) if (rpUtil(ds) && ++c === n) return ds;
  return rpAteUtil(rpFimMes(mes), -1);
}
/* p = { modo: 'dia' | 'util' | 'ultimo' | 'sem', n } → a data dentro do mês */
function rpData(mes, p, fer) {
  if (p.modo === 'ultimo') return rpAteUtil(rpFimMes(mes), -1);
  if (p.modo === 'util') return rpNUtil(mes, +p.n || 1);
  if (p.modo === 'sem') {
    if ((+p.n || 1) <= 1) return rpNUtil(mes, 1);
    const seg = []; for (let d = 2; d <= 31; d++) { const ds = mes + '-' + pad(d); if (ds <= rpFimMes(mes) && parse(ds).getDay() === 1) seg.push(ds); }
    return rpAteUtil(seg[Math.min(+p.n - 2, seg.length - 1)], 1);
  }
  const ult = +rpFimMes(mes).slice(8), ds = mes + '-' + pad(Math.min(+p.n || 1, ult));
  if (rpUtil(ds)) return ds;
  const ida = rpAteUtil(ds, fer === 'ant' ? -1 : 1);
  return ida.slice(0, 7) === mes ? ida : rpAteUtil(ds, fer === 'ant' ? 1 : -1);
}
const RP_MODOS = [['dia', 'Dia do mês'], ['util', 'Dia útil'], ['ultimo', 'Último dia útil'], ['sem', 'Semana do mês']];
const rpModoTxt = p => p.modo === 'ultimo' ? 'último dia útil' : p.modo === 'util' ? 'dia útil ' + p.n : p.modo === 'sem' ? 'semana ' + p.n : 'dia ' + p.n;
const rpMesTxt = m => m.ini.modo === m.fim.modo && m.ini.modo !== 'ultimo' ? rpModoTxt(m.ini) + ' → ' + m.fim.n : rpModoTxt(m.ini) + ' → ' + rpModoTxt(m.fim);

/* ---------- itens ---------- */
const rpItens = () => T('Config').filter(r => String(r.chave).startsWith('rotp|')).map(r => { const v = lerJson(r.valor, null); return v && v.n ? Object.assign({ rep: 'uteis' }, v, { id: String(r.chave).slice(5) }) : null; }).filter(Boolean);
const rpItem = id => rpItens().find(i => i.id === id);
const rpChaveFeito = (i, ds) => 'rotpf|' + (i.rep === 'mes' ? ds.slice(0, 7) : ds) + '|' + i.id;
const rpFeito = (i, ds) => B(cfg(rpChaveFeito(i, ds)));
const rpMarcar = (i, ds, v) => setCfg(rpChaveFeito(i, ds), v ? '1' : '0');
function rpJanela(i, ds) { const mes = ds.slice(0, 7), a = rpData(mes, i.m.ini, i.m.fer), b = rpData(mes, i.m.fim, i.m.fer); return [a, b < a ? a : b]; }
// 'on' = aparece no dia; 'atrasado' = passou do fim do mês e ainda não foi feito
function rpEstado(i, ds) {
  if (cfg('rotpsk|' + ds + '|' + i.id) === '1') return '';
  if (cfg('rotpmv|' + i.id) === ds && !rpFeito(i, ds)) return 'veio';
  if (i.desde && ds < i.desde) return '';
  if (i.rep === 'mes' && i.m) {
    const [a, b] = rpJanela(i, ds);
    if (ds >= a && ds <= b) return 'on';
    return ds === today() && ds > b && b >= (i.desde || '') && !rpFeito(i, ds) ? 'atrasado' : '';
  }
  if (i.rep === 'todo') return 'on';
  if (i.rep === 'escolher') return (i.d || []).includes(DOW[parse(ds).getDay()]) ? 'on' : '';
  return rpUtil(ds) ? 'on' : '';
}
const rpNoDia = (i, ds) => !!rpEstado(i, ds);
function rpSub(i, ds) {
  const est = rpEstado(i, ds), imp = imprevisto(i.id, ds);
  const rep = i.rep === 'mes' && i.m ? 'Todo mês · ' + rpMesTxt(i.m) : i.rep === 'todo' ? 'Todo dia' : i.rep === 'escolher' ? (i.d || []).map(d => DOWL[d].slice(0, 3)).join(', ') : 'Todo dia útil';
  const venc = i.rep === 'mes' && i.m && !rpFeito(i, ds) ? (est === 'atrasado' ? '<span class="rpvence">Atrasado</span>' : est === 'on' && rpJanela(i, ds)[1] === ds ? '<span class="rpvence">Vence hoje</span>' : '') : '';
  return [esc(rep), est === 'veio' ? 'veio de ontem' : '', venc, imp ? `<span class="rimp">! ${esc(imp.c)}</span>` : ''].filter(Boolean).join(' · ');
}

function rpLinha(i, ds) {
  const ok = rpFeito(i, ds), hoje = today(), imp = imprevisto(i.id, ds);
  return `<div class="li rli rpw ${ok ? 'feito' : ''}">
    <button class="rtx" data-act="rpEditar" data-id="${esc(i.id)}"><b>${esc(i.h)}</b><span><span class="rn">${esc(i.n)}</span><small>${rpSub(i, ds)}</small></span></button>
    ${ds > hoje ? '' : `${ok ? '' : `<button class="impb rimpb ${imp ? 'on' : ''}" data-act="impAbrir" data-id="${esc(i.id)}" data-d="${ds}" aria-label="Registrar imprevisto"><i>!</i></button>`}
    <button class="ck mini ${ok ? 'on' : ''}" style="--c:${ok ? 'var(--pos)' : '#FF4F5E'}" data-act="rpCheck" data-id="${esc(i.id)}" data-d="${ds}" aria-label="Marcar"><i>✓</i></button>`}</div>`;
}

/* ---------- tela: seletor e sub-abas ---------- */
function abaRotinaPro() {
  const lado = ST.rotLado || 'tudo', sub = ST.rotSub || 'hoje';
  const seg = `<div class="seg rplado">${[['tudo', 'Tudo'], ['p', 'Pessoal'], ['w', 'Profissional']].map(([v, n]) => `<button class="${v === lado ? 'on' : ''}" data-act="rpLado" data-v="${v}" aria-pressed="${v === lado}">${n}</button>`).join('')}</div>`;
  if (lado === 'p') return seg + abaRotinaP();
  if (lado === 'tudo') return seg + rpHoje(true);
  const subs = `<div class="tabs cinco rpsub">${[['hoje', 'Hoje'], ['fech', 'Fechamento'], ['ag', 'Aguardando'], ['man', 'Manual']].map(([v, n]) => `<button class="${v === sub ? 'on' : ''}" data-act="rpSub" data-v="${v}">${n}</button>`).join('')}</div>`;
  return seg + subs + (sub === 'fech' ? rpFech() : sub === 'ag' ? rpAg() : sub === 'man' ? rpMan() : rpHoje(false));
}

function rpHoje(misto) {
  const hoje = today(), dia = ST.rotDia || DOW[parse(hoje).getDay()], ds = rotDataDe(dia);
  const chips = `<div class="rdias">${ROT_SEM.map(([d, n]) => `<button class="chip ${d === dia ? 'on' : ''}" data-act="rotDia" data-v="${d}">${n}</button>`).join('')}</div>`;
  const w = rpItens().filter(i => rpNoDia(i, ds)).map(i => ({ w: 1, i }));
  const p = misto ? rotItens().filter(i => rotNoDia(i, ds)).map(i => ({ w: 0, i })) : [];
  const lista = p.concat(w).sort((a, b) => a.i.h.localeCompare(b.i.h) || a.i.n.localeCompare(b.i.n));
  const feito = x => x.w ? rpFeito(x.i, ds) : rotFeito(x.i, ds), nf = lista.filter(feito).length;
  const bloco = x => x.w ? periodoDe(x.i.h) : rotBloco(x.i);
  const barra = lista.length && ds <= hoje ? `<div class="rprog"><b>${nf} de ${lista.length}</b><span>${ds === hoje ? 'feitos hoje' : 'feitos'}</span><div class="bar"><i style="width:${pct(nf, lista.length)}%;background:var(--pos)"></i></div></div>` : '';
  const blocos = ROT_BLOCOS.map(([n, a]) => { const x = lista.filter(y => bloco(y) === a); return x.length ? `<div class="lbl">${n}</div><div class="card list">${x.map(y => y.w ? rpLinha(y.i, ds) : linhaRotina(y.i, ds)).join('')}</div>` : ''; }).join('');
  const nota = ds === hoje && cfg('rotpnota|' + hoje) ? `<div class="card rpnota"><div class="xs mut">LEMBRETE DE ONTEM</div><p>${esc(cfg('rotpnota|' + hoje))}</p><button class="btn sm ghost" data-act="rpNotaOk">Ok, já vi</button></div>` : '';
  const leg = misto ? `<div class="rpleg"><span><i style="background:var(--acc)"></i>Pessoal</span><span><i style="background:#6EA8FF"></i>Profissional</span></div>` : '';
  const c = rpCfg();
  const fim = misto ? '' : `<div class="lbl">Fechamento do dia</div><div class="card">
    <label class="row" style="justify-content:space-between"><span>Pop-up pra fechar o dia</span><input type="checkbox" ${c.fechar ? 'checked' : ''} data-on="rpCfg" data-f="fechar"></label>
    <div class="grid2" style="margin-top:8px"><div><label class="f">Aparece a partir de</label><input type="time" value="${esc(c.hora)}" data-on="rpCfg" data-f="hora"></div></div>
    <p class="xs mut" style="margin:10px 0 0">Só em dia útil e só se sobrou coisa. Aparece quando o app estiver aberto depois desse horário.</p></div>`;
  return chips + nota + leg + barra + (lista.length ? blocos : vazio('Nada na rotina nesse dia.')) +
    `<button class="btn ghost full" data-act="rpNovo">+ Adicionar na rotina</button>${fim}<div style="height:16px"></div>`;
}
const rpCfg = () => Object.assign({ fechar: true, hora: '18:00' }, lerJson(cfg('rotp_cfg'), {}));

/* ---------- novo item / editar ---------- */
function folhaRpItem(i) {
  const x = i || { n: '', h: '', rep: 'uteis', d: [], m: { ini: { modo: 'util', n: 3 }, fim: { modo: 'util', n: 5 }, fer: 'prox' } };
  const m = x.m || { ini: { modo: 'util', n: 3 }, fim: { modo: 'util', n: 5 }, fer: 'prox' };
  const seg = (act, lista, atual) => `<div class="rseg rpseg">${lista.map(([v, n]) => `<button type="button" class="chip ${v === atual ? 'on' : ''}" data-act="${act}" data-v="${v}">${n}</button>`).join('')}</div>`;
  const dias = x.d && x.d.length ? x.d : ROT_UTEIS;
  const cartao = (pre, titulo, p) => `<div class="card rpmes"><div class="xs mut">${titulo}</div><input type="hidden" name="${pre}_modo" value="${p.modo}">
    ${seg('rpModo', RP_MODOS.map(([v, n]) => [pre + ':' + v, n]), pre + ':' + p.modo)}
    <div class="rpn" ${p.modo === 'ultimo' ? 'hidden' : ''}><label class="f">${p.modo === 'sem' ? 'Semana número' : p.modo === 'util' ? 'Dia útil número' : 'Dia'}</label><input type="number" inputmode="numeric" name="${pre}_n" min="1" max="31" value="${esc(p.n || 1)}"></div></div>`;
  folha(`<h2>${i ? 'Editar item' : 'Novo na rotina'} · profissional</h2><form onsubmit="return false" data-rp>
  <label class="f">Nome</label><input name="n" maxlength="60" value="${esc(x.n)}" placeholder="Ex.: Rodar Processar_faturamento">
  <label class="f">Repetir</label><input type="hidden" name="rep" value="${x.rep}">
  ${seg('rpRep', [['uteis', 'Todo dia útil'], ['todo', 'Todo dia'], ['escolher', 'Escolher dias'], ['mes', 'Todo mês']], x.rep)}
  <div class="chips rdesc" data-so="escolher" ${x.rep === 'escolher' ? '' : 'hidden'}>${ROT_SEM.map(([d, n]) => `<button type="button" class="chip big-chip ${dias.includes(d) ? 'on' : ''}" data-act="rpPickDia" data-v="${d}">${n}</button>`).join('')}</div>
  <div data-so="mes" ${x.rep === 'mes' ? '' : 'hidden'}>
    ${cartao('ini', 'COMEÇA NO', m.ini)}${cartao('fim', 'TERMINA NO', m.fim)}
    <p class="xs mut">Aparece na Rotina do começo ao fim, de cada mês. No último dia, se ainda não estiver feito, fica em vermelho como "Vence hoje".</p>
    <label class="f">Se o dia cair em fim de semana ou feriado</label><input type="hidden" name="fer" value="${m.fer || 'prox'}">
    ${seg('rpFer', [['prox', 'Próximo dia útil'], ['ant', 'Dia útil anterior']], m.fer || 'prox')}</div>
  <div class="grid2"><div><label class="f">Início</label><input type="time" name="h" value="${esc(x.h)}"></div><div><label class="f">Fim (opcional)</label><input type="time" name="fim" value="${esc(x.fim || '')}"></div></div>
  </form><div style="height:16px"></div><button class="btn full" data-act="rpSalvar" data-id="${esc(x.id || '')}">Salvar</button>
  ${i ? `<div style="height:8px"></div><button class="btn danger full" data-act="rpTirar" data-id="${esc(x.id)}">Tirar da rotina</button>` : ''}`);
}

/* ---------- fechamento mensal com etapas dentro de etapas ---------- */
const RP_FECH_PAD = { modo: 'util', n: 6, fer: 'prox' };
const rpFechCfg = () => Object.assign({}, RP_FECH_PAD, lerJson(cfg('fech_cfg'), {}));
const rpFechTxt = c => c.modo === 'ultimo' ? 'último dia útil' : c.modo === 'util' ? c.n + 'º dia útil' : 'dia ' + c.n;
const rpPrazo = (mes, c) => rpData(mes, c.modo === 'ultimo' ? { modo: 'ultimo' } : { modo: c.modo, n: c.n }, c.fer);
// o checklist é do mês até o dia de fechamento passar; depois começa o do mês seguinte
function rpCiclo() {
  const c = rpFechCfg(), hoje = today(), m = hoje.slice(0, 7);
  if (hoje <= rpPrazo(m, c)) return m;
  const [y, mm] = m.split('-').map(Number); return ymd(new Date(y, mm, 1)).slice(0, 7);
}
const rpNos = () => T('Config').filter(r => String(r.chave).startsWith('fech|')).map(r => { const v = lerJson(r.valor, null); return v && v.n ? Object.assign({ p: '', o: 0 }, v, { id: String(r.chave).slice(5) }) : null; }).filter(Boolean).sort((a, b) => a.o - b.o);
const rpFilhos = (id, nos) => nos.filter(x => x.p === id);
function rpFolhas(id, nos) { const f = rpFilhos(id, nos); return f.length ? f.flatMap(x => rpFolhas(x.id, nos)) : [nos.find(x => x.id === id)]; }
const rpNivel = (id, nos) => { let n = 0, x = nos.find(y => y.id === id); while (x && x.p) { n++; x = nos.find(y => y.id === x.p); } return n; };
const rpFez = (id, ciclo) => B(cfg('fechf|' + ciclo + '|' + id));
function rpNoHtml(n, nos, ciclo, nivel) {
  const filhos = rpFilhos(n.id, nos), folhas = filhos.length ? rpFolhas(n.id, nos) : [n], fez = folhas.filter(f => rpFez(f.id, ciclo)).length;
  const ok = filhos.length ? folhas.length > 0 && fez === folhas.length : rpFez(n.id, ciclo);
  const aberto = ST.fOpen && ST.fOpen[n.id] !== undefined ? ST.fOpen[n.id] : nivel === 0;
  const dentro = filhos.length && aberto ? filhos.map(f => rpNoHtml(f, nos, ciclo, nivel + 1)).join('') +
    (nivel < 3 ? `<button class="rpadd" style="padding-left:${(nivel + 1) * 18 + 4}px" data-act="rpNoNovo" data-p="${esc(n.id)}">+ Adicionar dentro de "${esc(n.n)}"</button>` : '') : '';
  return `<div class="rpno ${ok ? 'feito' : ''}" style="padding-left:${nivel * 18}px">
    ${filhos.length ? `<button class="rpset ${aberto ? 'on' : ''}" data-act="rpAbre" data-id="${esc(n.id)}" aria-label="${aberto ? 'Fechar' : 'Abrir'}">›</button>` : '<span class="rpset"></span>'}
    ${filhos.length ? `<span class="rpck ${ok ? 'on' : ''}">${ok ? '✓' : ''}</span>` : `<button class="rpck ${ok ? 'on' : ''}" data-act="rpFez" data-id="${esc(n.id)}" aria-label="Marcar etapa">${ok ? '✓' : ''}</button>`}
    <button class="rpnome" data-act="rpNoEd" data-id="${esc(n.id)}">${esc(n.n)}</button>
    ${filhos.length ? `<span class="rpcnt">${fez}/${folhas.length}</span>` : ''}</div>${dentro}`;
}
function rpFech() {
  const c = rpFechCfg(), ciclo = rpCiclo(), nos = rpNos(), raizes = nos.filter(x => !x.p), prazo = rpPrazo(ciclo, c);
  const dia = `<div class="card rpmes"><div class="xs mut">DIA DE FECHAMENTO</div>
    <div class="rseg rpseg">${[['util', 'Dia útil'], ['dia', 'Dia do mês'], ['ultimo', 'Último dia útil']].map(([v, n]) => `<button class="chip ${c.modo === v ? 'on' : ''}" data-act="rpFechModo" data-v="${v}">${n}</button>`).join('')}</div>
    ${c.modo === 'ultimo' ? '' : `<div class="rpstep"><button data-act="rpFechN" data-v="-1" aria-label="Menos">−</button><b>${c.n}${c.modo === 'util' ? 'º dia útil' : ''}</b><button data-act="rpFechN" data-v="1" aria-label="Mais">+</button></div>`}
    ${c.modo === 'dia' ? `<label class="f">Se cair em fim de semana ou feriado</label><div class="rseg rpseg">${[['prox', 'Próximo dia útil'], ['ant', 'Dia útil anterior']].map(([v, n]) => `<button class="chip ${c.fer === v ? 'on' : ''}" data-act="rpFechFer" data-v="${v}">${n}</button>`).join('')}</div>` : ''}
    <p class="xs mut" style="margin:10px 0 0">Fecha no <b>${esc(rpFechTxt(c))}</b> de cada mês (${dm(prazo)} neste ciclo). O prazo das etapas principais e o começo do checklist do mês seguinte seguem esse dia.</p>
    <label class="f">Feriados da sua cidade (dd/mm, separados por vírgula)</label><input value="${esc(cfg('fer_extra'))}" placeholder="Ex.: 25/01, 09/07" data-on="rpFerExtra">
    <p class="xs mut" style="margin:6px 0 0">Já contam: feriados nacionais e Sexta-feira Santa.</p></div>`;
  const cards = raizes.map(r => { const f = rpFolhas(r.id, nos), fez = f.filter(x => rpFez(x.id, ciclo)).length, tem = rpFilhos(r.id, nos).length;
    return `<div class="card rpraiz"><div class="xs mut">ETAPA PRINCIPAL · ${esc(MESES[+ciclo.slice(5)- 1])} ${ciclo.slice(0, 4)}</div>
      <button class="rpnome grande" data-act="rpNoEd" data-id="${esc(r.id)}">${esc(r.n)}</button>
      <div class="xs mut">Prazo: ${esc(rpFechTxt(c))} (${dm(prazo)}) · ${tem ? plural(fez, 'feita', 'feitas') + ' de ' + f.length : 'sem etapas ainda'}</div>
      ${tem ? `<div class="bar" style="margin:8px 0 6px"><i style="width:${pct(fez, f.length)}%;background:var(--pos)"></i></div>` : ''}
      ${rpFilhos(r.id, nos).map(f2 => rpNoHtml(f2, nos, ciclo, 0)).join('')}
      <button class="rpadd" data-act="rpNoNovo" data-p="${esc(r.id)}">+ Adicionar dentro de "${esc(r.n)}"</button></div>`; }).join('');
  return dia + (cards || vazio('Monte o fechamento do mês: crie a etapa principal e vá colocando as etapas dentro dela. Cada etapa pode ter outras dentro.')) +
    `<button class="btn ghost full" data-act="rpNoNovo" data-p="">+ Nova etapa principal</button>
    <p class="xs mut" style="margin:12px 0 16px">A etapa de cima se marca sozinha quando tudo dentro dela estiver feito. Até 5 níveis. Quando o dia de fechamento passa, o checklist recomeça pro mês seguinte.</p>`;
}

/* ---------- aguardando ---------- */
const rpAgs = () => T('Config').filter(r => String(r.chave).startsWith('rotpag|')).map(r => { const v = lerJson(r.valor, null); return v && v.n ? Object.assign({ g: '', st: 'a' }, v, { id: String(r.chave).slice(7) }) : null; }).filter(Boolean);
const rpVence = a => a.st === 'a' && a.cob && a.cob <= today();
function rpAgLinha(a) {
  const hoje = today(), vence = rpVence(a);
  const info = a.st === 'r' ? `chegou ${dm(a.res || '')}` : `pedido em ${dm(a.ped)} · ${vence ? `<span class="rpvence">${a.cob === hoje ? 'cobrar hoje' : 'cobrar desde ' + dm(a.cob)}</span>` : 'cobrar ' + dm(a.cob)}${a.cobs ? ' · cobrado ' + a.cobs + 'x' : ''}`;
  return `<div class="rpag"><button class="rtx" data-act="rpAgEd" data-id="${esc(a.id)}"><span><span class="rn">${esc(a.n)}</span><small>${info}</small></span></button>
    ${a.st === 'r' ? `<button class="btn sm ghost" data-act="rpAgTirar" data-id="${esc(a.id)}">Tirar</button>`
      : vence ? `<div class="rpag3"><button class="btn sm" style="background:var(--pos);color:#04251B" data-act="rpAgChegou" data-id="${esc(a.id)}">Chegou</button><button class="btn sm ghost" data-act="rpAgCobrei" data-id="${esc(a.id)}">Cobrei (+2 dias)</button><button class="btn sm ghost" data-act="rpAgTirar" data-id="${esc(a.id)}">Tirar</button></div>`
        : `<button class="btn sm ghost" data-act="rpAgChegou" data-id="${esc(a.id)}">Chegou</button>`}</div>`;
}
function rpAg() {
  const todos = rpAgs(), ab = todos.filter(a => a.st === 'a'), res = todos.filter(a => a.st === 'r'), nv = ab.filter(rpVence).length;
  const grupos = {}; ab.forEach(a => (grupos[a.g || 'Sem grupo'] = grupos[a.g || 'Sem grupo'] || []).push(a));
  const nomes = Object.keys(grupos).sort((x, y) => grupos[y].filter(rpVence).length - grupos[x].filter(rpVence).length || x.localeCompare(y));
  const det = (chave, titulo, n, aberto, corpo, extra) => `<details class="card rpg" data-rp="${esc(chave)}" ${(ST.rpAb && ST.rpAb[chave] !== undefined ? ST.rpAb[chave] : aberto) ? 'open' : ''}><summary><span class="sp"><b>${esc(titulo)}</b></span>${extra || ''}<span class="rpcnt">${n}</span><i class="seta">›</i></summary>${corpo}</details>`;
  return `<div class="row" style="gap:8px;margin-bottom:12px"><span class="chip">${ab.length} aguardando</span>${nv ? `<span class="chip rpvencechip">${nv} pra cobrar hoje</span>` : ''}</div>`
    + (nomes.length ? nomes.map(g => { const l = grupos[g].slice().sort((x, y) => (x.cob || '').localeCompare(y.cob || '')), v = l.filter(rpVence).length;
      return det('g:' + g, g, l.length, v > 0, l.map(rpAgLinha).join(''), v ? `<span class="chip rpvencechip">${v} pra cobrar hoje</span>` : ''); }).join('') : vazio('Nada esperando resposta. Quando pedir algo pra alguém, anote aqui e o app lembra de cobrar.'))
    + (res.length ? det('resolvidos', 'Resolvidos', res.length, false, res.sort((x, y) => (y.res || '').localeCompare(x.res || '')).map(rpAgLinha).join('')) : '')
    + `<button class="btn ghost full" data-act="rpAgNovo">+ Novo pedido</button>
    <p class="xs mut" style="margin:12px 0 16px">No dia de cobrar, o item aparece com os botões Chegou, Cobrei (+2 dias) e Tirar. Os grupos são as pessoas ou áreas que você criar.</p>`;
}
function folhaRpAg(a) {
  const x = a || { n: '', g: '', ped: today(), cob: addDays(today(), 2) };
  const grupos = [...new Set(rpAgs().map(y => y.g).filter(Boolean))];
  folha(`<h2>${a ? 'Editar pedido' : 'Novo pedido'}</h2><form onsubmit="return false">
  <label class="f">O que está esperando</label><input name="n" maxlength="80" value="${esc(x.n)}" placeholder="Ex.: Base consolidada de dezembro">
  <label class="f">De quem ou de qual área</label><input name="g" list="rpgrupos" maxlength="40" value="${esc(x.g)}" placeholder="Ex.: Chefe, Dattos, Outras áreas"><datalist id="rpgrupos">${grupos.map(g => `<option value="${esc(g)}">`).join('')}</datalist>
  <div class="grid2"><div><label class="f">Pedi em</label><input type="date" name="ped" value="${esc(x.ped)}"></div><div><label class="f">Cobrar em</label><input type="date" name="cob" value="${esc(x.cob)}"></div></div>
  </form><div style="height:16px"></div><button class="btn full" data-act="rpAgSalvar" data-id="${esc(x.id || '')}">Salvar</button>
  ${a ? `<div style="height:8px"></div><button class="btn danger full" data-act="rpAgTirar" data-id="${esc(a.id)}">Tirar</button>` : ''}`);
}

/* ---------- manual da área ---------- */
const rpMans = () => T('Config').filter(r => String(r.chave).startsWith('rotpman|')).map(r => { const v = lerJson(r.valor, null); return v && v.n ? Object.assign({ passos: [] }, v, { id: String(r.chave).slice(8) }) : null; }).filter(Boolean).sort((a, b) => a.n.localeCompare(b.n));
function rpMan() {
  const l = rpMans();
  const card = m => `<details class="card rpg rpm" data-rp="m:${esc(m.id)}" data-nome="${esc(m.n.toLowerCase())}" ${ST.rpAb && ST.rpAb['m:' + m.id] ? 'open' : ''}><summary><span class="sp"><b>${esc(m.n)}</b><small>${plural(m.passos.length, 'passo', 'passos')}${m.at ? ' · atualizado ' + dm(m.at) : ''}</small></span><i class="seta">›</i></summary>
    ${m.passos.length ? `<ol class="rppassos">${m.passos.map(p => `<li>${esc(p)}</li>`).join('')}</ol>` : ''}
    ${m.onde ? `<div class="xs mut" style="margin-top:10px">ONDE FICAM OS ARQUIVOS</div><p class="sm" style="margin:2px 0">${esc(m.onde)}</p>` : ''}
    ${m.quem ? `<div class="xs mut" style="margin-top:10px">QUEM PEDE</div><p class="sm" style="margin:2px 0">${esc(m.quem)}</p>` : ''}
    <div class="row" style="gap:8px;margin-top:12px"><button class="btn sm ghost" data-act="rpManEd" data-id="${esc(m.id)}">Editar página</button><button class="btn sm ghost" data-act="rpManItem" data-id="${esc(m.id)}">Virar item na Rotina</button></div></details>`;
  return `<input class="rpbusca" data-rpbusca placeholder="Buscar processo" aria-label="Buscar processo">` + (l.length ? l.map(card).join('') : vazio('Anote aqui como cada processo da sua área é feito, pra não ficar só na cabeça.'))
    + `<button class="btn ghost full" data-act="rpManNovo">+ Novo processo</button>
    <p class="xs mut" style="margin:12px 0 16px">Cada processo é uma página. "Virar item na Rotina" cria o item já com o nome do processo.</p>`;
}
function folhaRpMan(m) {
  const x = m || { n: '', passos: [], onde: '', quem: '' };
  folha(`<h2>${m ? 'Editar processo' : 'Novo processo'}</h2><form onsubmit="return false">
  <label class="f">Nome do processo</label><input name="n" maxlength="80" value="${esc(x.n)}" placeholder="Ex.: Fechamento mensal do faturamento">
  <label class="f">Passos (um por linha, na ordem)</label><textarea name="passos" rows="7">${esc(x.passos.join('\n'))}</textarea>
  <label class="f">Onde ficam os arquivos</label><input name="onde" maxlength="200" value="${esc(x.onde || '')}">
  <label class="f">Quem pede</label><input name="quem" maxlength="200" value="${esc(x.quem || '')}">
  </form><div style="height:16px"></div><button class="btn full" data-act="rpManSalvar" data-id="${esc(x.id || '')}">Salvar</button>
  ${m ? `<div style="height:8px"></div><button class="btn danger full" data-act="rpManTirar" data-id="${esc(m.id)}">Tirar processo</button>` : ''}`);
}
document.addEventListener('input', ev => {
  if (!ev.target.matches || !ev.target.matches('[data-rpbusca]')) return;
  const q = ev.target.value.trim().toLowerCase();
  document.querySelectorAll('.rpm').forEach(el => { el.hidden = !!q && !el.dataset.nome.includes(q); });
});
document.addEventListener('toggle', ev => { const d = ev.target; if (d.classList && d.classList.contains('rpg') && d.dataset.rp) (ST.rpAb = ST.rpAb || {})[d.dataset.rp] = d.open; }, true);

/* ---------- fechamento do dia ---------- */
function rpPendentes(ds) { return rpItens().filter(i => rpNoDia(i, ds) && !rpFeito(i, ds)); }
function rpFecharDia(forca) {
  if (!rotProOn() || document.querySelector('.sheet')) return;
  const hoje = today(), c = rpCfg();
  if (!forca) {
    const agora = new Date(), min = agora.getHours() * 60 + agora.getMinutes();
    if (!c.fechar || min < hmMin(c.hora) || !rpUtil(hoje)) return;
    try { if (localStorage.getItem('rp_fd') === hoje) return; } catch (err) { /* sem armazenamento: avisa de novo no próximo minuto */ }
  }
  const todos = rpItens().filter(i => rpNoDia(i, hoje)), pend = todos.filter(i => !rpFeito(i, hoje));
  if (!forca && !pend.length) return;
  try { localStorage.setItem('rp_fd', hoje); } catch (err) { /* ok */ }
  folha(`<div class="xs mut" style="letter-spacing:.08em">FECHANDO O DIA · PROFISSIONAL</div>
    <h2 style="margin-top:4px">Hoje você fez ${todos.length - pend.length} de ${todos.length}</h2>
    <div class="bar" style="margin:8px 0 12px"><i style="width:${pct(todos.length - pend.length, todos.length)}%;background:var(--pos)"></i></div>
    ${pend.length ? `<p class="sm mut">Ficaram ${pend.length}. O que fazer com cada um? "Tirar" só some de hoje; o item continua na rotina.</p>` + pend.map(i => `<div class="rpfd" data-id="${esc(i.id)}"><b>${esc(i.n)}</b><div class="rpfd3"><button class="btn sm" style="background:var(--pos);color:#04251B" data-act="rpFdFiz" data-id="${esc(i.id)}">Fiz</button><button class="btn sm ghost" data-act="rpFdAmanha" data-id="${esc(i.id)}">Passar pra amanhã</button><button class="btn sm ghost" data-act="rpFdTirar" data-id="${esc(i.id)}">Tirar</button></div></div>`).join('') : '<p class="sm">Tudo feito. Bom descanso.</p>'}
    <form onsubmit="return false"><label class="f">O que não pode esquecer amanhã?</label><textarea name="nota" rows="2" placeholder="Opcional"></textarea></form>
    <div style="height:12px"></div><button class="btn full" data-act="rpFdFechar">Fechar o dia</button>`);
}
setInterval(() => { try { rpFecharDia(false); } catch (err) { /* nunca derruba o app */ } }, 60000);
setTimeout(() => { try { rpFecharDia(false); } catch (err) { /* idem */ } }, 4000);

/* ---------- ações ---------- */
const RP_ACT = {
  rpLado: d => { ST.rotLado = d.v; render(); },
  rpSub: d => { ST.rotSub = d.v; render(); },
  rpNovo: () => {
    if ((ST.rotLado || 'tudo') === 'w') return folhaRpItem();
    folha(`<h2>Novo na rotina</h2><p class="sm mut">Esse item é de qual lado?</p><div class="grid2"><button class="btn full ghost" data-act="rotNovo">Pessoal</button><button class="btn full" style="background:#3A86FF" data-act="rpNovoW">Profissional</button></div>`);
  },
  rpNovoW: () => folhaRpItem(),
  rpEditar: d => { const i = rpItem(d.id); if (i) folhaRpItem(i); },
  rpCheck: d => { const i = rpItem(d.id); if (!i) return; rpMarcar(i, d.d, !rpFeito(i, d.d)); render(); },
  rpRep: (d, el) => { const f = rotEscolher(el, 'rep'); f.querySelector('[data-so=escolher]').hidden = d.v !== 'escolher'; f.querySelector('[data-so=mes]').hidden = d.v !== 'mes'; },
  rpPickDia: (d, el) => el.classList.toggle('on'),
  rpFer: (d, el) => rotEscolher(el, 'fer'),
  rpModo: (d, el) => { const [pre, v] = d.v.split(':'), f = el.closest('form'); f.elements[pre + '_modo'].value = v; el.parentElement.querySelectorAll('.chip').forEach(b => b.classList.toggle('on', b === el)); const box = el.closest('.rpmes'), n = box.querySelector('.rpn'); n.hidden = v === 'ultimo'; n.querySelector('label').textContent = v === 'sem' ? 'Semana número' : v === 'util' ? 'Dia útil número' : 'Dia'; },
  rpSalvar: d => {
    const f = formDados(), n = (f.n || '').trim();
    if (!n) return toast('Escreve o nome');
    if (!f.h) return toast('Escolhe o horário de início');
    if (f.fim && f.fim <= f.h) return toast('O fim precisa ser depois do início');
    const v = { n, h: f.h, rep: f.rep };
    if (f.fim) v.fim = f.fim;
    if (f.rep === 'escolher') { v.d = $$('.sheet [data-act=rpPickDia].on').map(el => el.dataset.v); if (!v.d.length) return toast('Escolhe pelo menos um dia'); }
    if (f.rep === 'mes') {
      const P = (pre) => { const modo = f[pre + '_modo'] || 'util', max = modo === 'util' ? 23 : modo === 'sem' ? 5 : 31; return { modo, n: modo === 'ultimo' ? 0 : Math.max(1, Math.min(max, Math.round(+f[pre + '_n']) || 1)) }; };
      v.m = { ini: P('ini'), fim: P('fim'), fer: f.fer || 'prox' };
      const ref = today().slice(0, 7);
      if (rpData(ref, v.m.fim, v.m.fer) < rpData(ref, v.m.ini, v.m.fer)) return toast('O fim precisa vir depois do começo, no mesmo mês');
    }
    const antes = d.id ? lerJson(cfg('rotp|' + d.id), {}) : {};
    v.desde = antes.desde || today();
    setCfg('rotp|' + (d.id || uid('rw')), JSON.stringify(v));
    fecharTudo(); render(); toast('Rotina salva');
  },
  rpTirar: d => { apaga('Config', { chave: 'rotp|' + d.id }); fecharTudo(); render(); },
  rpNotaOk: () => { setCfg('rotpnota|' + today(), ''); render(); },
  /* fechamento */
  rpFechModo: d => { const c = rpFechCfg(); c.modo = d.v; if (d.v === 'util') c.n = Math.min(c.n, 23); setCfg('fech_cfg', JSON.stringify(c)); render(); },
  rpFechN: d => { const c = rpFechCfg(); c.n = Math.max(1, Math.min(c.modo === 'util' ? 23 : 31, c.n + +d.v)); setCfg('fech_cfg', JSON.stringify(c)); render(); },
  rpFechFer: d => { const c = rpFechCfg(); c.fer = d.v; setCfg('fech_cfg', JSON.stringify(c)); render(); },
  rpAbre: d => { ST.fOpen = ST.fOpen || {}; const ab = ST.fOpen[d.id] !== undefined ? ST.fOpen[d.id] : rpNivel(d.id, rpNos()) <= 1; ST.fOpen[d.id] = !ab; render(); },
  rpFez: d => { const k = 'fechf|' + rpCiclo() + '|' + d.id; setCfg(k, B(cfg(k)) ? '0' : '1'); render(); },
  rpNoNovo: d => {
    const nos = rpNos(), pai = nos.find(x => x.id === d.p);
    folha(`<h2>${pai ? 'Dentro de "' + esc(pai.n) + '"' : 'Nova etapa principal'}</h2><form onsubmit="return false"><label class="f">${pai ? 'Etapas (uma por linha)' : 'Nome'}</label>
    ${pai ? '<textarea name="n" rows="5" placeholder="Uma etapa por linha"></textarea>' : '<input name="n" maxlength="80" placeholder="Ex.: Entregar o faturamento">'}</form>
    <div style="height:16px"></div><button class="btn full" data-act="rpNoSalvar" data-p="${esc(d.p || '')}">Salvar</button>`);
  },
  rpNoSalvar: d => {
    const linhas = String(formDados().n || '').split('\n').map(s => s.trim()).filter(Boolean);
    if (!linhas.length) return toast('Escreve o nome');
    if (d.p && rpNivel(d.p, rpNos()) >= 4) return toast('Chegou no limite de 5 níveis');
    const base = Date.now(); linhas.forEach((n, k) => setCfg('fech|' + uid('fe') + k, JSON.stringify({ n: n.slice(0, 80), p: d.p || '', o: base + k })));
    if (d.p) { ST.fOpen = ST.fOpen || {}; ST.fOpen[d.p] = true; }
    fecharTudo(); render();
  },
  rpNoEd: d => {
    const nos = rpNos(), n = nos.find(x => x.id === d.id); if (!n) return;
    folha(`<h2>Editar etapa</h2><form onsubmit="return false"><label class="f">Nome</label><input name="n" maxlength="80" value="${esc(n.n)}"></form>
    <div style="height:16px"></div><button class="btn full" data-act="rpNoRenomear" data-id="${esc(n.id)}">Salvar</button>
    ${rpNivel(n.id, nos) < 4 ? `<div style="height:8px"></div><button class="btn ghost full" data-act="rpNoNovo" data-p="${esc(n.id)}">Adicionar etapas dentro</button>` : ''}
    <div style="height:8px"></div><button class="btn danger full" data-act="rpNoTirar" data-id="${esc(n.id)}">Tirar${rpFilhos(n.id, nos).length ? ' (e o que tem dentro)' : ''}</button>`);
  },
  rpNoRenomear: d => { const n = rpNos().find(x => x.id === d.id), nome = String(formDados().n || '').trim(); if (!n || !nome) return toast('Escreve o nome'); setCfg('fech|' + n.id, JSON.stringify({ n: nome, p: n.p, o: n.o })); fecharTudo(); render(); },
  rpNoTirar: d => { const nos = rpNos(), tira = id => { rpFilhos(id, nos).forEach(f => tira(f.id)); apaga('Config', { chave: 'fech|' + id }); }; tira(d.id); fecharTudo(); render(); },
  /* aguardando */
  rpAgNovo: () => folhaRpAg(),
  rpAgEd: d => { const a = rpAgs().find(x => x.id === d.id); if (a) folhaRpAg(a); },
  rpAgSalvar: d => {
    const f = formDados(), n = (f.n || '').trim(); if (!n) return toast('Escreve o que está esperando');
    const antes = d.id ? lerJson(cfg('rotpag|' + d.id), {}) : {};
    setCfg('rotpag|' + (d.id || uid('ag')), JSON.stringify(Object.assign({}, antes, { n, g: (f.g || '').trim(), ped: f.ped || today(), cob: f.cob || addDays(today(), 2), st: antes.st || 'a' })));
    fecharTudo(); render();
  },
  rpAgChegou: d => { const a = rpAgs().find(x => x.id === d.id); if (!a) return; setCfg('rotpag|' + a.id, JSON.stringify(Object.assign({}, a, { id: undefined, st: 'r', res: today() }))); render(); toast('Resolvido'); },
  rpAgCobrei: d => { const a = rpAgs().find(x => x.id === d.id); if (!a) return; setCfg('rotpag|' + a.id, JSON.stringify(Object.assign({}, a, { id: undefined, cob: addDays(today(), 2), cobs: (a.cobs || 0) + 1 }))); render(); toast('Cobrado. Próxima cobrança em 2 dias'); },
  rpAgTirar: d => { apaga('Config', { chave: 'rotpag|' + d.id }); fecharTudo(); render(); },
  /* manual */
  rpManNovo: () => folhaRpMan(),
  rpManEd: d => { const m = rpMans().find(x => x.id === d.id); if (m) folhaRpMan(m); },
  rpManSalvar: d => {
    const f = formDados(), n = (f.n || '').trim(); if (!n) return toast('Escreve o nome do processo');
    setCfg('rotpman|' + (d.id || uid('mn')), JSON.stringify({ n, passos: String(f.passos || '').split('\n').map(s => s.trim()).filter(Boolean), onde: (f.onde || '').trim(), quem: (f.quem || '').trim(), at: today() }));
    fecharTudo(); render();
  },
  rpManTirar: d => { apaga('Config', { chave: 'rotpman|' + d.id }); fecharTudo(); render(); },
  rpManItem: d => { const m = rpMans().find(x => x.id === d.id); if (m) folhaRpItem({ n: m.n, h: '', rep: 'uteis', d: [] }); },
  /* fechamento do dia */
  rpFdFiz: (d, el) => { const i = rpItem(d.id); if (i) { rpMarcar(i, today(), true); const l = el.closest('.rpfd'); if (l) l.remove(); } render(); },
  rpFdAmanha: (d, el) => { setCfg('rotpmv|' + d.id, addDays(today(), 1)); const l = el.closest('.rpfd'); if (l) l.remove(); },
  rpFdTirar: (d, el) => { setCfg('rotpsk|' + today() + '|' + d.id, '1'); const l = el.closest('.rpfd'); if (l) l.remove(); },
  rpFdFechar: () => { const nota = String((formDados().nota || '')).trim(); if (nota) setCfg('rotpnota|' + addDays(today(), 1), nota); fecharTudo(); render(); toast('Dia fechado'); }
};
const RP_ON = {
  rpCfg: (d, el) => { const c = rpCfg(); c[d.f] = el.type === 'checkbox' ? el.checked : (el.value || c[d.f]); setCfg('rotp_cfg', JSON.stringify(c)); },
  rpFerExtra: (d, el) => { setCfg('fer_extra', el.value.trim()); render(); }
};
Object.assign(ROTINA_ACT, RP_ACT);
Object.assign(ROTINA_ON, RP_ON);
