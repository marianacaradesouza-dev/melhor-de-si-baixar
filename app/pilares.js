/* Pilares do Modo caveira: são 4 lugares. Excluir e adicionar é no Perfil; o pincel no projeto
   muda a cor e o que conta em cada um. Cada pilar mostra os últimos 7 dias (hoje só conta o que já
   foi feito); o de Dinheiro não tem prazo de semana: só quebra com 3 meses sem nenhum movimento. */
const PILAR_PADRAO = [['corpo', 'Corpo'], ['mente', 'Mente'], ['rotina', 'Rotina'], ['dinheiro', 'Dinheiro']];
const PILAR_SUGESTOES = PILAR_PADRAO.concat([['tempo', 'Tempo de qualidade'], ['familia', 'Família'], ['fe', 'Fé'], ['trabalho', 'Trabalho']]);
const PILAR_CORES = ['', '#FFB703', '#3A86FF', '#B388FF', '#06D6A0', '#FF6FB5', '#FF8A3D'];
const PILAR_PEDRA = '#D9CBB0';
// o que o app já registra sozinho: [chave, nome, pilar em que começa]
const PILAR_FONTES = [['treinos', 'Treino do dia', 'corpo'], ['agua', 'Meta de água', 'corpo'], ['refeicoes', 'Plano de refeições', 'corpo'], ['estudos', 'Estudos no app', 'mente'], ['projetos', 'Check em qualquer projeto ou meta', 'mente']];
const PILAR_PARADO = 90;

// a caveira com os pilares ainda está em construção: a desenvolvedora liga pra ela em Liberações,
// e os outros só veem quando ela liberar. Desligado, nada é apagado.
const pilaresOn = () => typeof CONTAS === 'undefined' || CONTAS.ehDev() ? B(cfg('pilares_on')) : CONTAS.libera('pilares');

// sempre 4 lugares; null é lugar vago
function meusPilares() {
  const l = lerJson(cfg('pilares'), null);
  return Array.isArray(l) && l.length === 4 && l.every(p => p === null || (Array.isArray(p) && p[0] && p[1])) ? l : PILAR_PADRAO;
}
const pilaresUsados = () => meusPilares().filter(Boolean);
const pilarIds = () => pilaresUsados().map(p => p[0]);
// hábito e item da Rotina escolhem entre estes (o Dinheiro conta sozinho)
const pilarChips = () => pilaresUsados().filter(p => p[0] !== 'dinheiro').map(([id, nome]) => [id, e(nome)]);
// item da Rotina sem escolha conta no pilar Rotina; '' é "Nenhum"
const pilarDoItem = (i, ids) => i.pilar === undefined ? (ids.includes('rotina') ? 'rotina' : '') : ids.includes(i.pilar) ? i.pilar : '';
function pilarNoItem(id, pilar) {
  const v = lerJson(cfg('rot|' + id), null);
  if (v) setCfg('rot|' + id, JSON.stringify(Object.assign(v, { pilar })));
}
const fontesSalvas = () => lerJson(cfg('pilar_fontes'), {});
const fonteEm = (chave, m = fontesSalvas()) => chave in m ? m[chave] : (PILAR_FONTES.find(f => f[0] === chave) || [])[2] || '';
function pilarNaFonte(chave, pilar) { setCfg('pilar_fontes', JSON.stringify(Object.assign(fontesSalvas(), { [chave]: pilar }))); }
// projetos com check diário (o Modo caveira fica de fora)
const pilarProjetos = () => { const cav = (meuCaveira() || {}).id; return projetosVivos().filter(p => p.modelo === 'desafio' && p.id !== cav && statusDe(p) === 'ativo'); };

// dinheiro: Renda Extra, Investimentos, Poupança e depósitos ou retiradas nas caixinhas
function ultimoMovimento() {
  const hoje = today();
  return lancs().filter(l => {
    if (String(l.data).slice(0, 10) > hoje || (l.recorrente_id && !pago(l.id))) return false;
    if (l.categoria === 'Investimentos' || l.categoria === 'Poupança') return true;
    return l.tipo === 'entrada' && (l.categoria === 'Extra' || ['Renda Extra', 'Rendimentos de Investimentos'].includes(subDe(l)));
  }).map(l => l.data).concat(T('Config').filter(r => String(r.chave).startsWith('cx_mov|')).map(r => r.valor))
    .map(d => String(d || '').slice(0, 10)).filter(Boolean).sort().pop() || '';
}
function pilarDinheiro() {
  let desde = String(cfg('pilar_desde|dinheiro') || '').slice(0, 10);
  if (!desde) setCfg('pilar_desde|dinheiro', desde = today());
  const mov = ultimoMovimento(), parado = rotDiasEntre(mov > desde ? mov : desde, today()), morto = !!cfg('pilar_fim|dinheiro');
  return { mov, parado, morto, quebrado: morto || parado > PILAR_PARADO };
}

const primeiraData = l => l.map(x => String(x || '').slice(0, 10)).filter(Boolean).sort()[0] || '';

// cada fonte é [nome, feitos, previstos]; só entra quem já foi usado
function pilaresAgora() {
  const hoje = today(), dias = [6, 5, 4, 3, 2, 1, 0].map(n => addDays(hoje, -n));
  const meus = meusPilares(), ids = pilarIds(), semana = ids.filter(id => id !== 'dinheiro');
  const P = Object.fromEntries(semana.map(id => [id, []])), ligadas = fontesSalvas();
  const fonte = (p, nome, f) => {
    if (!P[p]) return;
    let feitos = 0, plan = 0;
    f((ds, ok) => { if (ok) { feitos++; plan++; } else if (ds < hoje) plan++; });
    if (plan) P[p].push([nome, feitos, plan]);
  };
  const desde = (ini, f) => { if (ini) dias.filter(d => d >= ini).forEach(f); };

  // hábitos, cada um no pilar escolhido
  semana.forEach(p => {
    let feitos = 0, plan = 0;
    habitosAtivos().filter(h => h.pilar === p).forEach(h => {
      const ini = String(h.criado_em || '').slice(0, 10) || dias[0], vale = dias.filter(d => d >= ini);
      if (h.frequencia === 'vezes') {
        const fez = vale.filter(d => feito(h.id, d)).length;
        const alvo = Math.max(Math.floor(porSemana(h) * vale.length / 7), Math.min(fez, porSemana(h)));
        feitos += Math.min(fez, alvo); plan += alvo;
      } else vale.filter(d => doDia(h, d)).forEach(d => {
        if (feito(h.id, d)) { feitos++; plan++; } else if (d < hoje) plan++;
      });
    });
    if (plan) P[p].push(['hábitos', feitos, plan]);
  });

  // o que o app registra sozinho, no pilar em que estiver ligado
  const treinos = T('Treino_Registro');
  fonte(fonteEm('treinos', ligadas), 'treinos', c => desde(primeiraData(treinos.map(x => x.data)), d => {
    if (treinoDoDia(d)) c(d, treinos.some(x => x.data === d));
  }));
  const meta = num(pf('meta_agua_l')), refs = T('Refeicoes_Registro');
  if (meta > 0) fonte(fonteEm('agua', ligadas), 'água', c => desde(primeiraData(refs.filter(x => x.refeicao_id === 'agua').map(x => x.data)), d => {
    c(d, num((acha('Refeicoes_Registro', d + '|agua') || {}).quantidade_l) >= meta);
  }));
  const plano = T('Refeicoes_Plano').filter(r => B(r.ativo) || r.ativo === '');
  fonte(fonteEm('refeicoes', ligadas), 'refeições', c => desde(primeiraData(refs.filter(x => x.refeicao_id !== 'agua' && B(x.feito)).map(x => x.data)), d => {
    plano.forEach(r => c(d, B((acha('Refeicoes_Registro', d + '|' + r.id) || {}).feito)));
  }));

  // Estudos e projetos: o dia conta se estudou ou marcou algum projeto (os ligados um a um ficam de fora)
  const cav = (meuCaveira() || {}).id;
  const todosChecks = T('Projetos_Checks').filter(x => x.projeto_id !== cav && B(x.feito));
  const avulsos = pilarProjetos().filter(p => semana.includes(ligadas['proj|' + p.id]));
  const checks = todosChecks.filter(x => !avulsos.some(p => p.id === x.projeto_id));
  const estudou = T('Config').filter(r => String(r.chave).startsWith('est|dia|') && B(r.valor)).map(r => String(r.chave).slice(8));
  const porDia = (pilar, nome, dias) => fonte(pilar, nome, c => desde(primeiraData(dias), d => c(d, dias.includes(d))));
  const emEstudos = fonteEm('estudos', ligadas), emProjetos = fonteEm('projetos', ligadas), comCheck = checks.map(x => String(x.data));
  if (emEstudos === emProjetos) porDia(emEstudos, 'estudo ou projeto', estudou.concat(comCheck));
  else { porDia(emEstudos, 'estudo', estudou); porDia(emProjetos, 'projetos', comCheck); }
  avulsos.forEach(p => {
    const feitos = todosChecks.filter(x => x.projeto_id === p.id).map(x => String(x.data));
    fonte(ligadas['proj|' + p.id], p.nome, c => desde(String(p.criado_em || '').slice(0, 10) || primeiraData(feitos), d => c(d, feitos.includes(d))));
  });

  // Itens criados na Rotina, cada um no pilar escolhido. Ligado a hábito que já tem pilar fica de fora (conta no hábito)
  const marcou = primeiraData(T('Config').filter(r => String(r.chave).startsWith('rotf|')).map(r => String(r.chave).split('|')[1]));
  const itens = rotGuardados().filter(i => { const h = rotHabito(i); return !(h && semana.includes(h.pilar)); });
  semana.forEach(p => fonte(p, p === 'rotina' ? 'itens' : 'rotina', c => itens.filter(i => pilarDoItem(i, ids) === p).forEach(i => {
    // quem escolheu o pilar conta desde que o item foi criado; o resto, só depois do primeiro ✓ na Rotina
    const escolhido = i.pilar === p, nasceu = i.desde || '';
    const comeco = escolhido ? nasceu || marcou : marcou && (nasceu > marcou ? nasceu : marcou);
    desde(comeco, d => { if (rotNoDia(i, d)) c(d, rotFeito(i, d)); });
  })));

  // eventos da agenda do celular que ela ligou ao pilar (só contam com ✓)
  semana.forEach(p => fonte(p, 'agenda', c => agendaNoPilar(p).forEach(ev => { if (ev.d >= dias[0] && ev.d <= hoje) c(ev.d, ev.feito); })));

  return meus.map(slot => {
    if (!slot) return { id: '', nome: 'vago', v: null, vago: true, fontes: [] };
    const [id, nome] = slot, cor = cfg('pilar_cor|' + id) || '';
    if (id === 'dinheiro') { const d = pilarDinheiro(); return { id, nome, cor, v: d.quebrado ? 0 : 100, texto: d.quebrado ? 'parado' : 'em dia', dinheiro: d, fontes: [] }; }
    const f = P[id];
    const v = f.length ? Math.round(f.reduce((t, [, a, b]) => t + a / b, 0) / f.length * 100) : null;
    return { id, nome, cor, v, fontes: f };
  });
}

// abaixo disso o pilar quebra
const PILAR_QUEBRA = 15, PILAR_X = [56, 138, 222, 304];

// onde a viga e a caveira ficam, conforme o que sobrou de pé
function apoioPilares(quebrado) {
  const de = PILAR_X.filter((x, i) => !quebrado[i]);
  if (!de.length) return { ang: 0, eixo: 180, desce: 59, x: 180 };
  if (de.length === 1) {
    // a viga tomba pro lado vazio e apoia na metade do pilar quebrado mais distante
    const k = de[0], j = k < 180 ? 304 : 56;
    return { ang: Math.atan(59 / (j - k)) * 180 / Math.PI, eixo: k, desce: 0, x: Math.max(62, Math.min(298, k - Math.sign(j - k) * 20)) };
  }
  // com dois de pé ela corre pro meio deles; com três ou quatro, fica no centro
  return { ang: 0, eixo: 180, desce: 0, x: de.length === 2 ? (de[0] + de[1]) / 2 : 180 };
}

// nome embaixo do pilar em até duas linhas; linha comprida é espremida pra caber
function pilarLinhas(nome) {
  const palavras = String(nome).split(/\s+/);
  if (nome.length <= 11 || palavras.length < 2) return [nome];
  let a = palavras.shift();
  while (palavras.length > 1 && (a + ' ' + palavras[0]).length <= 11) a += ' ' + palavras.shift();
  return [a, palavras.join(' ')];
}
function desenhoPilares(lista, pincel) {
  const extra = lista.some(p => pilarLinhas(p.nome).length > 1) ? 14 : 0;
  const com = lista.filter(p => p.v !== null);
  const media = com.length ? Math.round(com.reduce((t, p) => t + p.v, 0) / com.length) : null;
  const q = lista.map(p => p.v !== null && p.v < PILAR_QUEBRA), n = q.filter(Boolean).length, caiu = n === 4;
  // lugar vago não segura a viga quando algum pilar quebra
  const A = apoioPilares(n ? q.map((x, i) => x || !!lista[i].vago) : q);
  const alto = 395 + extra + (pincel ? 34 : 0);

  const colunas = lista.map((p, i) => {
    const x = PILAR_X[i];
    if (p.vago) return `<rect x="${x - 16}" y="233" width="32" height="96" fill="none" stroke="#5B5154" stroke-width="2" stroke-dasharray="6 6"/>
      <text x="${x}" y="361" text-anchor="middle" font-size="13" fill="#948A7C">vago</text>`;
    // as rachaduras seguem só a % do próprio pilar
    const v = p.v === null ? 100 : p.v, cor = v < 50 ? '#E0455A' : '#5A3A28', pedra = p.cor || PILAR_PEDRA;
    const racha = (limite, traco) => v < limite ? (p.cor ? `<path d="${traco}" stroke="#2A140C" stroke-width="6"/>` : '') + `<path d="${traco}" stroke="${cor}"/>` : '';
    const corpo = q[i]
      ? `<path d="M${x - 16} 329V286l7-5 6 9 7-8 6 6 6-7V329Z" fill="#948A7C"/><path d="M${x - 16} 286l7-5 6 9 7-8 6 6 6-7" fill="none" stroke="#E0455A" stroke-width="3"/>
         <g fill="#948A7C"><rect x="${x - 23}" y="329" width="46" height="11" rx="3"/><rect x="${x + 10}" y="328" width="30" height="10" rx="3" transform="rotate(-16 ${x + 25} 333)"/><rect x="${x - 33}" y="331" width="9" height="9"/></g>
         <g fill="#B9A98A"><rect class="pil-po" x="${x - 26}" y="272" width="6" height="6"/><rect class="pil-po" style="animation-delay:.45s" x="${x + 21}" y="264" width="5" height="5"/></g>`
      : `<g fill="${e(pedra)}"><rect x="${x - 23}" y="222" width="46" height="11" rx="3"/><rect x="${x - 16}" y="233" width="32" height="96"/><rect x="${x - 23}" y="329" width="46" height="11" rx="3"/></g>
         <path d="M${x - 8} 237V325M${x} 237V325M${x + 8} 237V325" stroke="#000" stroke-opacity=".22" stroke-width="2"/>
         <g fill="none" stroke-width="3.5" stroke-linejoin="round">${racha(80, `M${x + 16} 250L${x + 3} 262L${x + 10} 274`)}${racha(50, `M${x - 16} 298L${x} 286L${x - 7} 272L${x + 4} 258`)}${racha(30, `M${x - 10} 233L${x + 6} 248L${x - 4} 264M${x + 2} 286L${x + 14} 301L${x - 3} 314L${x + 6} 329`)}</g>`;
    const pct = p.texto || (p.v === null ? '—' : p.v + '%');
    const corPct = p.v === null ? '#948A7C' : p.v >= 80 ? '#7FD8B0' : p.v >= 50 ? '#FFD166' : '#FF7A85';
    const nome = pilarLinhas(p.nome).map((t, j) => `<text x="${x}" y="${361 + j * 14}" text-anchor="middle" font-size="13" fill="#F2EAE0"${t.length > 11 ? ' textLength="78" lengthAdjust="spacingAndGlyphs"' : ''}>${e(t)}</text>`).join('');
    const py = 408 + extra;
    const bt = pincel ? `<g data-act="pilarPincel" data-id="${e(p.id)}" role="button" aria-label="Editar ${e(p.nome)}" style="cursor:pointer"><rect x="${x - 36}" y="${py - 18}" width="72" height="36" fill="transparent"/>
      <circle cx="${x}" cy="${py}" r="15" fill="#231D1F" stroke="#5B5154"/><path d="M${x + 7} ${py - 8}L${x - 1} ${py + 1}" stroke="#F2EAE0" stroke-width="3.5" stroke-linecap="round"/><path d="M${x - 2} ${py + 1}c-4 0-5 2-5 4s-1 3-2 4c4 1 10 0 10-5Z" fill="#FFB703"/></g>` : '';
    return `<g data-i="${i}"><rect x="${x - 40}" y="215" width="80" height="${178 + extra}" fill="transparent"/>${corpo}
      ${nome}
      <text x="${x}" y="${382 + extra}" text-anchor="middle" font-size="16" font-weight="700" fill="${corPct}">${pct}</text></g>${bt}`;
  }).join('');

  // a caveira olha pro que caiu
  const fora = PILAR_X.filter((x, i) => q[i]);
  const esq = fora.some(x => x < A.x - 10), dir = fora.some(x => x > A.x + 10);
  const olhaX = esq && !dir ? -6 : dir && !esq ? 6 : 0, olhaY = n ? 4 : 0;
  const preocupada = n >= 2 && !caiu;
  const cranio = `<g transform="translate(180 161) scale(.72) translate(-100 -108)">
      <path d="M100 58C66 58 50 82 52 108C53 122 60 128 66 132L68 148C69 158 76 162 84 162H116C124 162 131 158 132 148L134 132C140 128 147 122 148 108C150 82 134 58 100 58Z" fill="#E9D5AD"/>
      <ellipse cx="80" cy="112" rx="13" ry="15" fill="#16100F"/><ellipse cx="120" cy="112" rx="13" ry="15" fill="#16100F"/>
      <g transform="translate(${olhaX} ${olhaY})"><g class="${esq && dir && !caiu ? 'pil-olha' : ''}" fill="#F2EAE0"><circle cx="80" cy="113" r="4.5"/><circle cx="120" cy="113" r="4.5"/></g></g>
      <path d="M100 126L93 141Q100 146 107 141Z" fill="#16100F"/><path d="M82 151H118M90 145V159M100 145V160M110 145V159" stroke="#16100F" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      ${preocupada ? '<path d="M66 96L90 86M134 96L110 86" stroke="#16100F" stroke-width="5" stroke-linecap="round"/><path d="M158 76Q170 94 158 98Q146 94 158 76Z" fill="#7FC4FF"/>' : ''}
      ${n >= 3 ? '<path d="M106 59L95 78L111 91L98 101M111 91L128 97M66 132L76 122L72 112" stroke="#5A3A28" stroke-width="3.5" fill="none"/>' : ''}
    </g>`;
  const balanco = n === 2 ? 'animation:pil-balanca 1.4s ease-in-out infinite' : n === 3 ? 'animation:pil-balanca2 .55s ease-in-out infinite' : '';
  const caveira = caiu ? '' : `<g transform="translate(${(A.x - 180).toFixed(1)} 0)"><g class="pil-rk" style="${balanco}"><g transform="rotate(${olhaX * 1.6} 180 161)">${cranio}</g></g></g>`;

  const firme = n === 0 && com.every(p => p.v >= 80);
  const titulo = media === null ? 'Sem pilares ainda' : firme ? 'Tudo firme' : ['Rachando', 'Um pilar caiu', 'Se equilibrando', 'Por um fio!', 'Caiu.'][n];
  const sub = media === null ? 'Toque no pincel pra ligar coisas aos pilares' : caiu ? '"Acreditei tanto em você que rachei."' : `Sua base está em ${media}%`;

  return `<svg viewBox="0 0 360 ${alto}" width="100%" role="img" aria-label="${titulo}. ${lista.map(p => e(p.nome) + ' ' + (p.v === null ? 'sem dados' : p.v + '%')).join(', ')}">
  <rect width="360" height="${alto}" rx="16" fill="#0B0A0B"/>
  <g fill="#F2EAE0" opacity=".35"><circle cx="30" cy="90" r="1.2"/><circle cx="318" cy="76" r="1.5"/><circle cx="80" cy="150" r="1"/><circle cx="330" cy="165" r="1"/><circle cx="286" cy="120" r="1.2"/></g>
  <text x="180" y="36" text-anchor="middle" font-size="22" font-weight="700" fill="${media === null || firme || (n === 0) ? '#FFD166' : '#FF7A85'}">${titulo}</text>
  <text x="180" y="58" text-anchor="middle" font-size="13" fill="#C4BAAD">${sub}</text>
  <rect x="18" y="340" width="324" height="4" rx="2" fill="#3A3335"/>
  ${colunas}
  <g transform="translate(0 ${A.desce}) rotate(${A.ang.toFixed(1)} ${A.eixo} 222)">
    <rect x="28" y="200" width="304" height="22" rx="4" fill="#E9DCC2"/><path d="M36 208H324M36 215H324" stroke="#B9A98A" stroke-width="1.5"/>
    ${caveira}
  </g>
  ${caiu ? `<g transform="translate(0 143) rotate(108 180 161)">${cranio}</g>` : ''}</svg>`;
}

const pilarNomeDe = id => (pilaresUsados().find(p => p[0] === id) || [])[1] || '';
function pilarResumo(p) {
  if (p.vago) return 'Adicione um pilar no Perfil';
  const d = p.dinheiro;
  if (d) return d.morto ? 'Quebrado. Pra voltar, exclua no Perfil e crie de novo' : d.quebrado ? 'Mais de 3 meses sem nenhum movimento'
    : `${d.mov ? `último movimento há ${rotDiasEntre(d.mov, today())} dias` : 'nenhum movimento ainda'} · sem nada novo, quebra em ${PILAR_PARADO + 1 - d.parado} dias`;
  return p.fontes.length ? p.fontes.map(([n, a, b]) => `${e(n)} ${a} de ${b}`).join(' · ') : 'Toque no pincel pra ligar coisas a este pilar';
}
function cardPilares() {
  if (!pilaresOn()) return '';
  const l = pilaresAgora();
  const din = l.find(p => p.dinheiro && p.dinheiro.quebrado && !p.dinheiro.morto);
  const linha = p => `<div class="li sm" style="align-items:flex-start"><b style="width:84px;flex:none">${e(p.nome)}</b><span class="sp mut">${pilarResumo(p)}</span></div>`;
  return `<div class="lbl"><span>Meus pilares <button type="button" class="pil-ajuda" data-act="pilarAjuda" aria-label="Sobre os pilares">?</button></span></div>${desenhoPilares(l, true)}
    ${din ? `<div class="card" style="margin-top:8px"><b>${e(din.nome)} quebrou</b><p class="sm">Mais de 3 meses sem nenhuma atualização, está tudo bem?</p>
      <div class="grid2"><button class="btn" data-act="pilarBem">Sim, tudo bem</button><button class="btn ghost" data-act="pilarNaoBem">Não</button></div></div>` : ''}
    <div class="card list" style="margin-top:8px">${l.map(linha).join('')}</div>
    ${agPendentes().length ? `<div style="height:8px"></div>${agBotaoPendentes(agPendentes().length)}` : ''}`;
}

/* Perfil: excluir e adicionar (não tem renomear) */
function pilaresPerfil() {
  if (!meuCaveira() || !pilaresOn()) return '';
  return `<div class="lbl">Meus pilares · Modo caveira</div><div class="card list">${pilaresUsados().map(([id, nome]) =>
    `<div class="li"><i class="pil-cor" style="background:${e(cfg('pilar_cor|' + id) || PILAR_PEDRA)}"></i><b class="sp">${e(nome)}</b><button type="button" class="btn sm ghost" data-act="pilarExcluir" data-id="${e(id)}">Excluir</button></div>`).join('') || '<div class="li mut">Nenhum pilar.</div>'}</div>
  ${meusPilares().includes(null) ? '<button type="button" class="btn ghost full" data-act="pilarNovo" style="margin-top:8px">+ Adicionar pilar</button>' : ''}`;
}
const pilarRefazPerfil = () => { const el = $('#pilPerfil'); if (el) el.innerHTML = pilaresPerfil(); };
// excluir solta tudo que estava ligado; criado de novo, o pilar volta inteiro
function pilarApagar(id) {
  const ids = pilarIds(), m = fontesSalvas();
  T('Habitos').filter(h => h.pilar === id).forEach(h => put('Habitos', Object.assign({}, h, { pilar: '' })));
  rotGuardados().filter(i => pilarDoItem(i, ids) === id).forEach(i => pilarNoItem(i.id, ''));
  // evento da agenda que era dele volta pra Pendentes
  T('Config').filter(r => String(r.chave).startsWith('agp|') && (lerJson(r.valor, null) || {}).p === id).map(r => String(r.chave).slice(4)).forEach(agEsquecer);
  PILAR_FONTES.forEach(([c]) => { if (fonteEm(c, m) === id) m[c] = ''; });
  Object.keys(m).forEach(c => { if (m[c] === id) m[c] = ''; });
  setCfg('pilar_fontes', JSON.stringify(m));
  setCfg('pilar_cor|' + id, ''); setCfg('pilar_desde|' + id, ''); setCfg('pilar_fim|' + id, '');
  setCfg('pilares', JSON.stringify(meusPilares().map(p => p && p[0] === id ? null : p)));
}
function pilarAdicionar(id, nome) {
  const l = meusPilares().slice(), vaga = l.indexOf(null);
  if (vaga < 0) return toast('São 4: exclua um primeiro');
  if (l.some(p => p && p[0] === id)) return toast('Esse pilar você já tem');
  // pilar padrão que volta recupera o que conta sozinho (se não foi pra outro)
  const m = fontesSalvas();
  PILAR_FONTES.forEach(([c, , padrao]) => { if (padrao === id && m[c] === '') delete m[c]; });
  setCfg('pilar_fontes', JSON.stringify(m));
  l[vaga] = [id, nome];
  setCfg('pilares', JSON.stringify(l));
  setCfg('pilar_desde|' + id, today());
  fecharTudo(); pilarRefazPerfil(); toast('Pilar adicionado');
}

/* Pincel: cor e o que conta no pilar */
// as categorias são as mesmas do menu do app; Finanças só existe no pilar do Dinheiro
function pilarLigacoes(id) {
  const botao = (acao, nome) => `<button type="button" class="btn ghost full pil-mais" data-act="${acao}" data-id="${e(id)}">${nome}</button>`;
  const categoria = (titulo, partes, botoes) => `<label class="f">${titulo}</label><div class="card list">${partes.filter(([, l]) => l.length).map(([sub, l]) => `<div class="pil-sub">${sub}</div>${l.join('')}`).join('') || '<div class="li mut sm">Nada aqui ainda.</div>'}</div>${botoes}`;
  if (id === 'dinheiro') {
    const conta = nome => `<div class="li"><span class="sp">${nome}</span><span class="sm mut">conta sozinho</span></div>`;
    return categoria('Finanças', [['Entradas', ['Renda Extra', 'Rendimentos de Investimentos'].map(conta)], ['Guardado', ['Investimentos', 'Poupança', 'Caixinhas'].map(conta)]],
      botao('pilarNovoLanc', '+ Entrada ou investimento') + botao('pilarNovaCaixinha', '+ Caixinha'))
      + '<p class="sm mut">Só quebra se passar 3 meses sem nenhum movimento.</p>';
  }
  const ids = pilarIds(), m = fontesSalvas();
  const linha = (k, v, nome, em) => `<button type="button" class="li pil-liga" data-act="pilarLiga" data-id="${e(id)}" data-k="${k}" data-v="${e(v)}"><span class="sp">${e(nome)}${em && em !== id && pilarNomeDe(em) ? `<small>está em ${e(pilarNomeDe(em))}</small>` : ''}</span><span class="ck mini ${em === id ? 'on' : ''}" style="--c:var(--pos)"><i>✓</i></span></button>`;
  const fontes = (...chaves) => PILAR_FONTES.filter(f => chaves.includes(f[0])).map(([c, nome]) => linha('f', c, nome, fonteEm(c, m)));
  const projetos = tipo => pilarProjetos().filter(p => (p.tipo || 'projeto') === tipo).map(p => linha('f', 'proj|' + p.id, (p.emoji || '') + ' ' + p.nome, m['proj|' + p.id]));
  const soltos = rotGuardados().filter(i => { const h = rotHabito(i); return !(h && ids.includes(h.pilar)); });
  return categoria('Saúde', [['Treinos', fontes('treinos')], ['Alimentação', fontes('agua', 'refeicoes')], ['Rotina', soltos.map(i => linha('r', i.id, i.n, pilarDoItem(i, ids)))]], botao('pilarNovoItem', '+ Na Rotina'))
    + categoria('Evolução', [['Hábitos', habitosAtivos().map(h => linha('h', h.id, (h.emoji || '') + ' ' + h.nome, h.pilar))], ['Projetos', fontes('projetos').concat(projetos('projeto'))], ['Metas', projetos('meta')]], botao('pilarNovoHabito', '+ Hábito'))
    + categoria('Estudos', [['Aulas e cursos', fontes('estudos')]], '')
    + (agendaOn() ? categoria('Agenda do celular', [['Eventos', agPorNome().map(ev => linha('a', ev.k, ev.n, agPilarDe(ev.k)))]], '') : '');
}
function pilarFolha(id) {
  const cor = cfg('pilar_cor|' + id) || '';
  folha(`<h2>${e(pilarNomeDe(id))}</h2><label class="f">Cor</label><div class="chips">${PILAR_CORES.map(c => `<button type="button" class="swatch ${cor === c ? 'on' : ''}" style="background:${c || PILAR_PEDRA}" data-act="pilarCor" data-id="${e(id)}" data-v="${c}" aria-label="Cor"></button>`).join('')}</div>
    <div id="pilLiga">${pilarLigacoes(id)}</div><div style="height:16px"></div><button type="button" class="btn full" data-act="pilarPronto">Pronto</button>`);
}

const PILAR_ACT = {
  pilarPincel: d => pilarFolha(d.id),
  pilarPronto: () => { fecharTudo(); render(); },
  pilarCor: (d, el) => { el.parentElement.querySelectorAll('.on').forEach(b => b.classList.remove('on')); el.classList.add('on'); setCfg('pilar_cor|' + d.id, d.v); },
  pilarLiga: d => {
    if (d.k === 'h') { const h = T('Habitos').find(x => x.id === d.v); put('Habitos', Object.assign({}, h, { pilar: h.pilar === d.id ? '' : d.id })); }
    else if (d.k === 'r') { const i = rotGuardados().find(x => x.id === d.v); pilarNoItem(i.id, pilarDoItem(i, pilarIds()) === d.id ? '' : d.id); }
    else if (d.k === 'a') { const ev = agPorNome().find(x => x.k === d.v); if (agPilarDe(d.v) === d.id) agEsquecer(d.v); else if (ev) agDecidir(ev.k, ev.n, d.id); }
    else pilarNaFonte(d.v, fonteEm(d.v) === d.id ? '' : d.id);
    $('#pilLiga').innerHTML = pilarLigacoes(d.id);
  },
  pilarNovoHabito: d => { fecharTudo(); folhaHabito({ cor: VIVID[T('Habitos').length % 8], emoji: '✨', frequencia: 'todo_dia', periodo: 'm', pilar: d.id }); },
  pilarNovoItem: d => { fecharTudo(); folhaRotina(null, d.id); },
  pilarNovoLanc: () => { fecharTudo(); folhaLanc(); },
  pilarNovaCaixinha: () => { fecharTudo(); ACT.editCaixinha({}); },
  pilarAjuda: () => folha(`<h2>Meus pilares</h2><p>Os pilares são alteráveis no <b>Perfil</b>: lá você exclui ou adiciona.</p>
    <p class="sm mut">O pincel embaixo de cada um muda a cor e o que conta nele. Cada pilar olha os últimos 7 dias. O de Dinheiro olha os últimos 3 meses.</p>
    <button type="button" class="btn full" data-act="pilarIrPerfil">Ir para o Perfil</button>`),
  pilarIrPerfil: () => { fecharTudo(); location.hash = '#/perfil'; },
  pilarExcluir: d => folha(`<h2>Excluir o pilar ${e(pilarNomeDe(d.id))}?</h2><p class="mut">Tudo que está ligado a ele perde o vínculo. Os hábitos e itens continuam no app.</p>
    <button type="button" class="btn danger full" data-act="pilarExcluirOk" data-id="${e(d.id)}">Excluir</button>`),
  pilarExcluirOk: d => { pilarApagar(d.id); fecharTudo(); pilarRefazPerfil(); toast('Pilar excluído'); },
  pilarNovo: () => {
    const tem = pilarIds();
    folha(`<h2>Novo pilar</h2><div class="chips">${PILAR_SUGESTOES.filter(s => !tem.includes(s[0])).map(([id, nome]) => `<button type="button" class="chip" data-act="pilarPor" data-v="${id}">${e(nome)}</button>`).join('')}</div>
      <label class="f">Criar o meu</label><input name="novo" maxlength="18" placeholder="Ex.: Minha cachorra"><div style="height:12px"></div><button type="button" class="btn full" data-act="pilarCriar">Adicionar</button>`);
  },
  pilarPor: d => pilarAdicionar(d.v, PILAR_SUGESTOES.find(s => s[0] === d.v)[1]),
  pilarCriar: () => {
    const nome = $('.sheet [name=novo]').value.trim().replace(/\s+/g, ' ');
    if (!nome) return toast('Escreve o nome do pilar');
    const pronto = PILAR_SUGESTOES.find(s => s[1].toLowerCase() === nome.toLowerCase());
    // nome de finanças segue a regra do Dinheiro
    pilarAdicionar(pronto ? pronto[0] : /finan|dinheiro|invest|renda/i.test(nome) ? 'dinheiro' : 'px_' + hash(nome.toLowerCase()), pronto ? pronto[1] : nome);
  },
  pilarBem: () => { setCfg('pilar_desde|dinheiro', today()); render(); toast('Ok, pilar reestruturado'); },
  pilarNaoBem: () => folha(`<h2>Tem certeza?</h2><p class="mut">O pilar fica quebrado. Só volta se você excluir no Perfil e criar de novo.</p>
    <button type="button" class="btn danger full" data-act="pilarFim">Deixar quebrado</button><div style="height:8px"></div><button type="button" class="btn ghost full" data-act="pilarPronto">Voltar</button>`),
  pilarFim: () => { setCfg('pilar_fim|dinheiro', today()); fecharTudo(); render(); }
};
