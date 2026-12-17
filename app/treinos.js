/* ---------- treinos: biblioteca de exercícios, caveira animada e treino cronometrado ---------- */
const EQUIP = { P: 'Peso corporal', B: 'Barra', H: 'Halter', M: 'Máquina', C: 'Máquina de cardio', L: 'Polia', F: 'Faixa elástica', S: 'Fita de suspensão', K: 'Kettlebell', A: 'Anilha', J: 'Pular corda', O: 'Outro' };
const MUSCULOS = [['Parte superior', ['Peito', 'Costas superiores', 'Dorsais', 'Trapézio', 'Ombros', 'Deltoides posteriores', 'Manguito rotador', 'Pescoço']],
  ['Braços', ['Bíceps', 'Tríceps', 'Antebraços']], ['Core', ['Abdômen', 'Oblíquos', 'Lombar']],
  ['Parte inferior', ['Quadríceps', 'Isquiotibiais', 'Glúteos', 'Panturrilhas', 'Adutores do quadril', 'Abdutores do quadril', 'Flexores do quadril', 'Canelas']],
  ['Condicionamento', ['Cardio', 'Corpo inteiro', 'Mobilidade', 'Outros']]];
// músculo|equipamento:nome;equipamento:nome
const BIBLIOTECA = `Peito|M:Crucifixo (máquina);H:Crucifixo (halter);L:Crucifixo (polia);P:Flexão;P:Paralela para peitoral;M:Supino (máquina);B:Supino inclinado (barra);H:Supino inclinado (halter);B:Supino reto (barra);H:Supino reto (halter)
Costas superiores|H:Remada apoiada no banco (halter);L:Remada baixa (polia);B:Remada cavalinho;B:Remada curvada (barra);P:Remada invertida;M:Remada sentada (máquina);H:Remada unilateral (halter)
Dorsais|P:Barra fixa;M:Barra fixa assistida (máquina);P:Barra fixa supinada;H:Pullover (halter);L:Pullover (polia);L:Puxada alta (polia)
Trapézio|B:Encolhimento de ombros (barra);H:Encolhimento de ombros (halter);M:Encolhimento de ombros (máquina)
Ombros|B:Desenvolvimento (barra);H:Desenvolvimento (halter);M:Desenvolvimento (máquina);H:Desenvolvimento Arnold (halter);H:Elevação frontal (halter);H:Elevação lateral (halter);L:Elevação lateral (polia);B:Push press (barra);B:Remada alta (barra)
Deltoides posteriores|H:Crucifixo inverso (halter);L:Face pull (polia);M:Voador inverso (máquina)
Manguito rotador|F:Rotação externa (elástico);L:Rotação externa (polia)
Pescoço|A:Extensão de pescoço (anilha);A:Flexão de pescoço (anilha)
Bíceps|H:Rosca concentrada (halter);B:Rosca direta (barra EZ);B:Rosca direta (barra);H:Rosca direta (halter);L:Rosca direta (polia);H:Rosca martelo (halter);B:Rosca Scott (barra)
Tríceps|P:Flexão diamante;P:Mergulho de tríceps;B:Supino fechado (barra);H:Tríceps francês (halter);L:Tríceps francês (polia);L:Tríceps polia;B:Tríceps testa (barra)
Antebraços|H:Caminhada do fazendeiro (halter);B:Rosca de punho (barra);B:Rosca inversa (barra);P:Suspensão na barra
Abdômen|P:Abdominal;P:Abdominal completo;L:Abdominal na polia;P:Dead bug;P:Elevação de pernas deitado;P:Elevação de pernas na barra;P:Prancha;O:Roda abdominal
Oblíquos|P:Abdominal bicicleta;P:Giro russo;L:Lenhador (polia);P:Prancha lateral
Lombar|P:Extensão lombar;M:Extensão lombar (máquina);B:Good morning (barra);P:Superman
Quadríceps|P:Agachamento (peso corporal);H:Agachamento búlgaro (halter);B:Agachamento frontal (barra);H:Agachamento goblet (halter);B:Agachamento livre (barra);H:Avanço (halter);M:Cadeira extensora;M:Hack squat (máquina);M:Leg press (máquina);H:Step up (halter)
Isquiotibiais|M:Cadeira flexora;B:Levantamento terra (barra);B:Levantamento terra romeno (barra);H:Levantamento terra romeno (halter);B:Levantamento terra sumô (barra);M:Mesa flexora;P:Rosca nórdica
Glúteos|M:Coice (máquina);L:Coice (polia);B:Elevação pélvica (barra);M:Elevação pélvica (máquina);P:Ponte de glúteo
Panturrilhas|M:Panturrilha em pé (máquina);M:Panturrilha no leg press (máquina);M:Panturrilha sentado (máquina)
Adutores do quadril|M:Cadeira adutora;P:Prancha de Copenhagen
Abdutores do quadril|P:Abdução em concha;M:Cadeira abdutora;F:Caminhada lateral com elástico
Flexores do quadril|P:Elevação de joelhos na barra;F:Flexão de quadril (elástico)
Canelas|P:Elevação de tibial
Cardio|C:Air bike;C:Bicicleta estacionária;P:Caminhada;O:Ciclismo;P:Corrida;C:Elíptica;C:Esteira;O:Natação;J:Pular corda;C:Remo ergométrico;C:Simulador de escadas;P:Trilha
Corpo inteiro|B:Arranco (barra);B:Arremesso (barra);P:Burpee;H:Clean e desenvolvimento (halter);K:Levantamento turco (kettlebell);B:Power clean (barra);K:Swing com kettlebell;B:Thruster (barra)
Mobilidade|P:Alongamento;O:Liberação com rolo;P:Yoga`.split('\n').flatMap(l => {
  const [mus, itens] = l.split('|');
  return itens.split(';').map(i => ({ nome: i.slice(2), eq: i[0], mus }));
}).sort((a, b) => a.nome.localeCompare(b.nome, 'pt'));

// quem já tem animação da caveira; os outros mostram a caveira parada
// a caveira de cada exercício: os abdominais são os desenhos originais; o resto é montado em caveira.js com as mesmas peças
const ANIMADOS = { 'abdominal': 'abdominal', 'abdominal bicicleta': 'bicicleta', 'abdominal completo': 'completo' };
let NOMES_CV;
// nas listas a imagem é um botão: tocar abre o exercício grande e animado
function caveiraImg(nome, cls = 'cv') {
  if (cls !== 'cv') return caveiraDesenho(nome, cls);
  return `<span class="cv-toque" role="button" tabindex="0" aria-label="Ver ${e(nome)} animado" data-act="verEx" data-v="${e(nome)}">${caveiraDesenho(nome, cls)}</span>`;
}
function caveiraDesenho(nome, cls) {
  const k = String(nome || '').trim().toLowerCase();
  if (ANIMADOS[k]) return `<img class="${cls}" src="caveira/${ANIMADOS[k]}.gif" alt="" loading="lazy">`;
  const n = (NOMES_CV = NOMES_CV || new Map(CV.nomes().map(x => [x.toLowerCase(), x]))).get(k);
  if (!n) return `<img class="${cls} parada" src="caveira/parada.jpg" alt="" loading="lazy">`;
  return cls === 'cv' ? CV.mini(n, cls) : CV.animado(n, cls);
}

const naBiblioteca = nome => BIBLIOTECA.find(b => b.nome.toLowerCase() === String(nome || '').trim().toLowerCase());
// "30 s" -> 30; "20 min" -> 1200; repetições -> 0
function tempoDe(txt) {
  const m = String(txt || '').toLowerCase().match(/(\d+)\s*(min|seg|s)\b/);
  return m ? +m[1] * (m[2] === 'min' ? 60 : 1) : 0;
}
// descanso padrão entre as séries: 45 s (ela troca no exercício se quiser); cardio e mobilidade não têm pausa
const DESCANSO_PADRAO = 45;
function descansoAuto(x) {
  const b = naBiblioteca(x.nome);
  if ((b && (b.mus === 'Cardio' || b.mus === 'Mobilidade')) || tempoDe(x.reps_ou_tempo) >= 300) return 0;
  return DESCANSO_PADRAO;
}
const descansoDe = x => x.descanso_s === '' || x.descanso_s == null ? descansoAuto(x) : num(x.descanso_s);
/* ----- carga e objetivo ----- */
const semPausa = b => !!b && (b.mus === 'Cardio' || b.mus === 'Mobilidade');
// 'PC' = peso corporal; número = kg. Exercício sem carga guardada usa o que a biblioteca diz
function cargaDe(x) {
  if (x.carga != null) return x.carga;
  const b = naBiblioteca(x.nome);
  return b && b.eq === 'P' && !semPausa(b) ? 'PC' : '';
}
const cargaTxt = x => { const c = cargaDe(x); return c === 'PC' ? 'peso corporal' : c === '' ? '' : String(c).replace('.', ',') + ' kg'; };
const OBJETIVOS = { forca: ['Força', 3, '5', 'Força: carga pesada, até 6 repetições, 2 a 5 séries. A recomendação clássica é de 2 a 5 min de pausa.'],
  massa: ['Massa', 3, '10', 'Massa: 6 a 12 repetições, parando perto do limite. Some 10 séries ou mais por músculo na semana; pausa acima de 60 s ajuda um pouco.'],
  resist: ['Resistência', 2, '15', 'Resistência: carga leve, 12 repetições ou mais, 2 a 3 séries, pausa curta.'] };
function camposCarga(x) {
  const c = x.nome ? cargaDe(x) : '', tipo = c === 'PC' ? 'pc' : 'kg';
  const objetivos = semPausa(naBiblioteca(x.nome)) || tempoDe(x.reps_ou_tempo) ? '' : `<label class="f">Objetivo (preenche séries e repetições)</label>
    <div class="chips" data-grupo="objetivo">${Object.entries(OBJETIVOS).map(([k, o]) => `<button type="button" class="chip" data-act="objetivo" data-v="${k}">${o[0]}</button>`).join('')}</div><p class="xs mut" id="objDica" style="margin-top:6px"></p>`;
  return `${objetivos}<label class="f">Carga</label><input type="hidden" name="tipo_carga" value="${tipo}">
    <div class="chips" data-grupo="tipo_carga">${[['kg', 'Em kg'], ['pc', 'Peso corporal']].map(([v, t]) => `<button type="button" class="chip ${tipo === v ? 'on' : ''}" data-act="pick" data-n="tipo_carga" data-v="${v}">${t}</button>`).join('')}</div>
    <div data-se="tipo_carga" data-v="kg" style="margin-top:8px;${tipo === 'kg' ? '' : 'display:none'}"><input name="carga" inputmode="decimal" placeholder="Quantos kg?" value="${tipo === 'kg' ? e(String(c).replace('.', ',')) : ''}"></div>`;
}
const seriesDe = x => Math.max(1, Math.round(num(x.series)) || 1);
const duracaoTreino = lista => lista.reduce((s, x) => s + seriesDe(x) * (tempoDe(x.reps_ou_tempo) || 4 * (parseInt(x.reps_ou_tempo, 10) || 12)) + (seriesDe(x) - 1) * descansoDe(x) + 60, 0);

// canetinha no canto de cada exercício: abre a tela de editar
const lapisEx = x => `<button type="button" class="ex-lapis" aria-label="Editar ${e(x.nome)}" data-act="editExercicio" data-id="${e(x.id)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 013 3L8 19z M14.5 6.5l3 3"/></svg></button>`;

/* ----- escolher exercícios ----- */
let BIB = { tid: null, q: '', mus: '', eq: '', sel: new Set() };
const semAcento = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function bibLista() {
  const q = semAcento(BIB.q.trim());
  const l = BIBLIOTECA.filter(b => (!q || semAcento(b.nome).includes(q)) && (!BIB.mus || b.mus === BIB.mus) && (!BIB.eq || b.eq === BIB.eq));
  return l.map(b => `<button type="button" class="bib${BIB.sel.has(b.nome) ? ' on' : ''}" data-act="bibSel" data-v="${e(b.nome)}">${caveiraImg(b.nome)}<span class="sp"><b>${e(b.nome)}</b><small>${EQUIP[b.eq]} · ${b.mus}</small></span><i></i></button>`).join('')
    || '<div class="empty">Nada com esse filtro. Toque em “+ criar o meu”.</div>';
}
const bibBotao = () => BIB.sel.size ? `Adicionar ${BIB.sel.size} ${BIB.sel.size === 1 ? 'exercício' : 'exercícios'}` : 'Marque os exercícios';
function vBiblioteca(tid) {
  if (!T('Treinos').some(t => t.id === tid)) return topo('Adicionar exercício', { voltar: true }) + vazio('Treino não encontrado.');
  if (BIB.tid !== tid) BIB = { tid, q: '', mus: '', eq: '', sel: new Set() };
  return topo('Adicionar exercício', { voltar: true }) + `
  <input id="bibQ" type="search" placeholder="Buscar exercícios" value="${e(BIB.q)}">
  <div class="grid2" style="margin-top:10px">
   <select id="bibMus"><option value="">Músculo</option>${MUSCULOS.map(([g, l]) => `<optgroup label="${g}">${l.filter(m => BIBLIOTECA.some(b => b.mus === m)).map(m => `<option ${BIB.mus === m ? 'selected' : ''}>${m}</option>`).join('')}</optgroup>`).join('')}</select>
   <select id="bibEq"><option value="">Equipamento</option>${Object.entries(EQUIP).filter(([k]) => BIBLIOTECA.some(b => b.eq === k)).map(([k, n]) => `<option value="${k}" ${BIB.eq === k ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
  <button class="btn ghost full" style="margin:10px 0" data-act="bibCriar" data-id="${e(tid)}">+ criar o meu</button>
  <div id="bibLista">${bibLista()}</div>
  <div class="bib-pe"><button class="btn full" id="bibOk" data-act="bibAdicionar" ${BIB.sel.size ? '' : 'disabled'}>${bibBotao()}</button></div>`;
}
document.addEventListener('input', ev => {
  const campo = { bibQ: 'q', bibMus: 'mus', bibEq: 'eq' }[ev.target.id];
  if (!campo) return;
  BIB[campo] = ev.target.value;
  document.getElementById('bibLista').innerHTML = bibLista();
});

/* ----- treinar: cronômetro, descanso e próxima série ----- */
const treinoAuto = () => String(cfg('treino_auto')) === '1';
const relogio = ms => { const s = Math.max(0, Math.round(ms / 1000)); return (s >= 3600 ? Math.floor(s / 3600) + ':' + pad(Math.floor(s / 60) % 60) : Math.floor(s / 60)) + ':' + pad(s % 60); };
const exAtual = () => exercicios(TA.id)[TA.i];
// se ela mudar o número de séries no meio do treino, a lista acompanha
const feitasDe = x => { const s = TA.sets[x.id] || (TA.sets[x.id] = []); while (s.length < seriesDe(x)) s.push(false); s.length = seriesDe(x); return s; };
function iniciaSerie() {
  const t = tempoDe(exAtual().reps_ou_tempo);
  Object.assign(TA, { fase: 'serie', ini: Date.now(), ate: t ? Date.now() + t * 1000 : 0, novoEx: false });
}
// depois de uma série marcada: descansa e, se acabou o exercício, já mostra o próximo
function depoisDaSerie(x) {
  const acabou = feitasDe(x).every(Boolean), ult = TA.i === exercicios(TA.id).length - 1;
  if (acabou && ult) { TA.fase = 'pronto'; return; }
  if (acabou) { TA.i++; TA.novoEx = true; }
  const d = descansoDe(x);
  if (d > 0) Object.assign(TA, { fase: 'descanso', ate: Date.now() + d * 1000 });
  else TA.fase = 'pronto';
}
function concluiSerie() {
  const x = exAtual(), s = feitasDe(x), i = s.indexOf(false);
  if (i >= 0) s[i] = true;
  depoisDaSerie(x);
}
function tiqueTA() {
  if (!TA || TA.fim || !location.hash.startsWith('#/treinar')) return clearInterval(timerTA);
  const agora = Date.now();
  if (TA.fase === 'descanso' && agora >= TA.ate) {
    if (navigator.vibrate) navigator.vibrate([300, 120, 300]);
    if (treinoAuto() && !TA.novoEx) iniciaSerie(); else TA.fase = 'pronto';
    return render();
  }
  if (TA.fase === 'serie' && TA.ate && agora >= TA.ate) {
    if (navigator.vibrate) navigator.vibrate([300, 120, 300]);
    if (treinoAuto()) concluiSerie(); else TA.ate = 0;
    return render();
  }
  const tempo = $('#timer'), total = $('#total');
  if (tempo && TA.fase !== 'pronto') tempo.textContent = relogio(TA.fase === 'serie' && !TA.ate ? agora - TA.ini : TA.ate - agora);
  if (total) total.textContent = relogio(agora - TA.t0);
}
const chaveAuto = () => `<div class="chips" style="justify-content:center">${[['0', 'Manual: eu clico'], ['1', 'Próxima série automática']].map(([v, t]) => `<button type="button" class="chip ${(treinoAuto() ? '1' : '0') === v ? 'on' : ''}" data-act="modoTA" data-v="${v}">${t}</button>`).join('')}</div>`;
function vTreinar(id) {
  const t = T('Treinos').find(x => x.id === id);
  const ex = t ? exercicios(id) : [];
  if (!t || !ex.length) return topo('Treinar', { voltar: true }) + vazio('Esse treino não tem exercícios.');
  if (!TA || TA.id !== id) TA = { id, i: 0, sets: {}, fim: false, fase: 'intro' };
  if (TA.fim) {
    const total = Object.values(TA.sets).reduce((s, a) => s + a.filter(Boolean).length, 0);
    return topo('Treino concluído', { voltar: true }) + `<div class="trn"><div style="font-size:64px">💀🔥</div><h2>Treino concluído!</h2>
    <p class="mut">${total} ${total === 1 ? 'série feita' : 'séries feitas'} em ${e(t.nome)}${TA.durou ? `, em ${relogio(TA.durou)}` : ''}.<br>O hábito de treino foi marcado sozinho.</p>
    <a class="btn" href="#/inicio" data-act="fimTA">Voltar pro início</a></div>`;
  }
  if (TA.fase === 'intro') return topo(t.nome, { voltar: true }) + `
    <div class="card" style="text-align:center"><div class="big" style="color:var(--acc)">≈ ${Math.round(duracaoTreino(ex) / 60)} min</div><div class="sm mut">${ex.length} ${ex.length === 1 ? 'exercício' : 'exercícios'} · ${ex.reduce((s, x) => s + seriesDe(x), 0)} séries</div>
    <div style="margin-top:12px">${chaveAuto()}</div></div>
    <div class="card list">${ex.map(x => `<div class="li ex-li">${lapisEx(x)}${caveiraImg(x.nome)}<div class="sp"><b>${e(x.nome)}</b><div class="sm mut">${seriesDe(x)} × ${e(x.reps_ou_tempo || '')}${cargaTxt(x) ? ` · ${cargaTxt(x)}` : ''}${descansoDe(x) ? ` · descanso ${relogio(descansoDe(x) * 1000)}` : ''}</div></div></div>`).join('')}</div>
    <button class="btn full" data-act="comecarTA">▶ Começar treino</button><div style="height:16px"></div>`;
  TA.i = Math.min(TA.i, ex.length - 1);
  const x = ex[TA.i], sets = feitasDe(x), ult = TA.i === ex.length - 1;
  const prox = sets.indexOf(false) + 1, acabou = !prox, agora = Date.now();
  clearInterval(timerTA); timerTA = setInterval(tiqueTA, 250);
  const painel = TA.fase === 'serie'
    ? `<div class="mut sm">Série ${prox || sets.length} em andamento</div><div class="timer" id="timer">${relogio(TA.ate ? TA.ate - agora : agora - TA.ini)}</div><button class="btn full" data-act="fezSerie">✓ Terminei a série</button>`
    : TA.fase === 'descanso'
      ? `<div class="mut sm">Descanso${TA.novoEx ? ' · a seguir: ' + e(x.nome) : ''}</div><div class="timer" id="timer">${relogio(TA.ate - agora)}</div><button class="btn full ghost" data-act="${TA.novoEx ? 'pularDescanso' : 'iniciaTA'}">${TA.novoEx ? 'Pular descanso' : `▶ Começar série ${prox} agora`}</button>`
      : acabou
        ? `<p class="mut sm">Todas as séries feitas.</p>${ult ? '<button class="btn full" data-act="terminarTA">Terminar treino</button>' : '<button class="btn full" data-act="proxTA">Próximo exercício →</button>'}`
        : `<div class="mut sm">Quando estiver pronta</div><div style="height:10px"></div><button class="btn full" data-act="iniciaTA">▶ Começar série ${prox}</button>`;
  return topo(t.nome, { voltar: true }) + `<div class="trn" style="padding-top:0">
  <div class="row sm mut"><span class="sp" style="text-align:left">Exercício ${TA.i + 1} de ${ex.length}</span><span>⏱ <b id="total">${relogio(agora - TA.t0)}</b></span></div>
  <div class="bar" style="margin:6px 0 12px"><i style="width:${Math.round(TA.i / ex.length * 100)}%"></i></div>
  ${caveiraImg(x.nome, 'cv-grande')}
  <h2 style="margin:8px 0 2px">${e(x.nome)}</h2><div class="big" style="color:var(--acc)">${seriesDe(x)} × ${e(x.reps_ou_tempo || '')}</div>
  <button class="btn ghost" style="margin-top:6px" data-act="editExercicio" data-id="${e(x.id)}">✎ ${cargaTxt(x) || 'Carga e séries'}</button>
  ${x.obs ? `<p class="mut sm">${e(x.obs)}</p>` : ''}
  <div class="sets" style="margin:12px 0">${sets.map((v, i) => `<button class="${v ? 'on' : ''}" data-act="serie" data-i="${i}">${v ? '✓' : i + 1}</button>`).join('')}</div>
  <div style="min-height:150px">${painel}</div>
  ${chaveAuto()}
  <div class="row" style="margin-top:12px"><button class="btn ghost sp" data-act="antTA" ${TA.i ? '' : 'disabled'}>← Anterior</button><button class="btn ghost sp" data-act="${ult ? 'terminarTA' : 'proxTA'}">${ult ? 'Terminar' : 'Pular →'}</button></div></div>`;
}

const ACT_TREINOS = {
  objetivo: (d, el) => {
    const f = el.closest('form'), [, series, reps, dica] = OBJETIVOS[d.v];
    el.parentElement.querySelectorAll('.chip').forEach(b => b.classList.toggle('on', b === el));
    f.querySelector('[name=series]').value = series; f.querySelector('[name=reps_ou_tempo]').value = reps;
    f.querySelector('#objDica').textContent = dica;
  },
  verEx: d => {
    const img = caveiraDesenho(d.v, 'cv-grande'), b = naBiblioteca(d.v);
    folha(`<div class="ver-ex">${img}<h2>${e(d.v)}</h2>${b ? `<p class="mut sm">${EQUIP[b.eq]} · ${b.mus}</p>` : ''}${img.includes('parada') ? '<p class="mut sm">Esse exercício ainda não tem animação.</p>' : ''}
      <button class="btn full ghost" data-act="fechar">Fechar</button></div>`);
  },
  bibSel: (d, el) => {
    const v = d.v; if (BIB.sel.has(v)) BIB.sel.delete(v); else BIB.sel.add(v);
    document.querySelectorAll('#bibLista .bib').forEach(b => b.classList.toggle('on', BIB.sel.has(b.dataset.v)));
    const ok = $('#bibOk'); ok.textContent = bibBotao(); ok.disabled = !BIB.sel.size;
  },
  bibCriar: d => folhaExercicio(d.id),
  bibAdicionar: () => {
    const tid = BIB.tid; let ordem = exercicios(tid).length;
    BIB.sel.forEach(nome => {
      const b = naBiblioteca(nome);
      const longo = b.mus === 'Cardio' || b.mus === 'Mobilidade';
      const parado = /prancha|suspensão|fazendeiro/i.test(nome);
      put('Treino_Exercicios', { id: uid('e'), treino_id: tid, ordem: ++ordem, nome, series: longo ? 1 : 3,
        reps_ou_tempo: b.mus === 'Cardio' ? '20 min' : b.mus === 'Mobilidade' ? '10 min' : parado ? '30 s' : '12', descanso_s: '', obs: '' });
    });
    BIB = { tid: null, q: '', mus: '', eq: '', sel: new Set() };
    location.hash = '#/treino/' + tid;
  },
  modoTA: d => { setCfg('treino_auto', d.v); render(); },
  comecarTA: () => {
    Object.assign(TA, { fase: 'pronto', t0: Date.now() });
    if (navigator.wakeLock) navigator.wakeLock.request('screen').catch(() => {}); // tela acesa durante o treino
    render(); window.scrollTo(0, 0);
  },
  iniciaTA: () => { iniciaSerie(); render(); },
  fezSerie: () => { concluiSerie(); render(); },
  serie: d => {
    const x = exAtual(), s = feitasDe(x); s[+d.i] = !s[+d.i];
    if (s[+d.i]) depoisDaSerie(x); else TA.fase = 'pronto';
    render();
  },
  pularDescanso: () => { TA.fase = 'pronto'; render(); },
  proxTA: () => { TA.i++; TA.fase = 'pronto'; TA.novoEx = false; render(); },
  antTA: () => { TA.i = Math.max(0, TA.i - 1); TA.fase = 'pronto'; TA.novoEx = false; render(); }
};
