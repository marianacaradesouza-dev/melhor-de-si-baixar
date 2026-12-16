/* Projetos e metas: status, modelos, listas, links e fotos, o Modo caveira sugerido e o visual conquistado. */

/* ---------- status: só ativo ou pausado ---------- */
const statusDe = p => p && p.status === 'pausado' ? 'pausado' : 'ativo';

/* ---------- modelos (os prontos e os criados por você) ---------- */
const modelosMeus = () => lerJson(cfg('modelos'), {});
const modeloDe = k => MODELOS[k] || modelosMeus()[k] || MODELOS.branco;
const tiposComCheck = p => modeloDe(p.modelo).secoes.filter(s => s[2]).map(s => s[0]);
// link e foto não contam como etapa do projeto
const ehEtapa = i => i.tipo !== 'link' && i.tipo !== 'anexo';

function escolherModelo(atual) {
  const prontos = Object.entries(MODELOS).filter(([k]) => k !== 'branco'), meus = Object.entries(modelosMeus());
  const card = (k, emoji, nome, desc, extra = '') => `<button type="button" class="mod ${atual === k ? 'on' : ''}" data-act="pick" data-n="modelo" data-v="${e(k)}"><span class="mod-ico">${emoji}</span><span class="sp"><b>${e(nome)}</b><small>${e(desc)}</small></span>${extra}</button>`;
  return `<label class="f">Modelo</label><input type="hidden" name="modelo" value="${e(atual)}"><div class="mods" data-grupo="modelo">
    ${prontos.map(([k, m]) => card(k, m.emoji, m.nome, m.desc)).join('')}
    ${meus.map(([k, m]) => card(k, m.emoji, m.nome, 'Seu modelo: ' + m.desc)).join('')}
    ${card('novo', '➕', 'Criar meu modelo', 'Você dá o nome e escolhe as listas que quer.')}</div>
  <div data-se="modelo" data-v="novo" style="display:none">
    <label class="f">Nome do seu modelo</label><input name="mod_nome" placeholder="Ex.: Canal de vídeos" maxlength="30">
    <label class="f">Listas com ✓ (separe por vírgula)</label><input name="mod_check" placeholder="Ex.: Tarefas, Vídeos">
    <label class="f">Listas só de anotação (separe por vírgula)</label><input name="mod_nota" placeholder="Ex.: Ideias">
  </div>
  ${meus.length ? '<button type="button" class="linkbt" data-act="modelosGerir">Apagar um modelo meu</button>' : ''}`;
}

// devolve o id do modelo novo, ou '' se faltou alguma coisa
function criarModelo(f) {
  const nome = String(f.mod_nome || '').trim();
  const lista = s => String(s || '').split(',').map(x => x.trim()).filter(Boolean).slice(0, 4);
  const com = lista(f.mod_check), sem = lista(f.mod_nota);
  if (!nome) { toast('Dá um nome pro seu modelo'); return ''; }
  if (!com.length && !sem.length) { toast('Escreva pelo menos uma lista'); return ''; }
  const secoes = com.map((t, i) => ['tarefa' + (i ? i + 1 : ''), t, true]).concat(sem.map((t, i) => ['nota' + (i ? i + 1 : ''), t, false]));
  const id = uid('m');
  setCfg('modelos', JSON.stringify(Object.assign({}, modelosMeus(), { [id]: { nome, emoji: '🧩', desc: com.concat(sem).join(', '), secoes } })));
  return id;
}

/* ---------- abre e fecha (lembra como ficou neste aparelho) ---------- */
const guardado = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (err) { return {}; } };
const dobraAberta = (k, padrao, onde = 'msw_dobra') => { const m = guardado(onde); return k in m ? !!m[k] : padrao; };
document.addEventListener('toggle', ev => {
  const d = ev.target; if (!d.dataset || !(d.dataset.dobra || d.dataset.menu)) return;
  const onde = d.dataset.dobra ? 'msw_dobra' : 'msw_menu';
  try { localStorage.setItem(onde, JSON.stringify(Object.assign(guardado(onde), { [d.dataset.dobra || d.dataset.menu]: d.open }))); } catch (err) { }
  if (d.open) limitar7();
}, true);
// mais de 7 itens: mostra 7 e o resto rola
function limitar7() {
  $$('[data-max7]').forEach(el => {
    const l = el.children;
    el.style.maxHeight = ''; el.classList.remove('rola7');
    if (l.length <= 7 || !el.offsetParent) return;
    el.style.maxHeight = (l[7].offsetTop - l[0].offsetTop + 18) + 'px'; el.classList.add('rola7');
  });
}

/* ---------- listas do projeto ---------- */
function itemLinha(i, marca, c) {
  return `<div class="li">${marca ? `<button class="ck ${B(i.feito) ? 'on' : ''}" style="--c:${e(c)};width:30px;height:30px;font-size:14px" data-act="itemFeito" data-id="${e(i.id)}" aria-label="${B(i.feito) ? 'Voltar pra pendente' : 'Concluir'}">✓</button>` : ''}
    <div class="sp" data-act="editItem" data-id="${e(i.id)}"><b style="${B(i.feito) ? 'text-decoration:line-through;opacity:.6' : ''}">${e(i.titulo)}</b>${i.conteudo ? `<div class="xs mut">${e(String(i.conteudo).slice(0, 120))}</div>` : ''}${i.prazo ? `<div class="xs" style="color:var(--acc)">até ${dm(i.prazo)}</div>` : ''}</div></div>`;
}
function secoesProjeto(p, c, itens) {
  return modeloDe(p.modelo).secoes.map(([tipo, titulo, marca]) => {
    const its = itens.filter(i => i.tipo === tipo);
    const cab = `<div class="lbl">${e(titulo)} <button data-act="novoItem" data-id="${e(p.id)}" data-v="${tipo}">+ adicionar</button></div>`;
    const lista = l => `<div class="card list" data-max7>${l.map(i => itemLinha(i, marca, c)).join('')}</div>`;
    if (!its.length) return cab + '<div class="xs mut" style="padding:0 4px">Nada ainda.</div>';
    if (!marca) return cab + lista(its);
    const fim = /[ao]s$/i.test(titulo) && /(tarefas|metas|notas|ideias|aulas)$/i.test(titulo) ? 'as' : 'os';
    const dobra = (k, rot, l, aberta, nada) => `<details class="dobrinha" data-dobra="${e(k)}" ${dobraAberta(k, aberta) ? 'open' : ''}><summary><i class="seta">›</i><span>${rot}</span><b>${l.length}</b></summary>${l.length ? lista(l) : `<div class="xs mut vazia">${nada}</div>`}</details>`;
    return cab + dobra(p.id + '|' + tipo + '|p', 'Pendentes', its.filter(i => !B(i.feito)), true, 'Nada pendente 🙌')
      + dobra(p.id + '|' + tipo + '|c', 'Concluíd' + fim, its.filter(i => B(i.feito)), false, 'O que você marcar ✓ desce pra cá.');
  }).join('');
}

/* ---------- links e fotos do projeto ---------- */
// só endereço de internet: qualquer outra coisa vira https
const urlCerta = u => { u = String(u || '').trim(); return !u ? '' : /^https?:\/\//i.test(u) ? u : 'https://' + u.replace(/^[a-z][a-z0-9+.-]*:\/*/i, ''); };
function anexosProjeto(p, itens) {
  const l = itens.filter(i => !ehEtapa(i));
  return `<div class="lbl">Links e fotos <span class="lbl-acoes"><button data-act="novoLink" data-id="${e(p.id)}">+ link</button><label>+ foto<input type="file" accept="image/*" hidden data-on="anexoFoto" data-id="${e(p.id)}"></label></span></div>
  ${l.length ? `<div class="card list" data-max7>${l.map(i => i.tipo === 'link'
    ? `<div class="li"><span class="anx">🔗</span><a class="sp" style="min-width:0" href="${e(urlCerta(i.conteudo))}" target="_blank" rel="noopener"><b>${e(i.titulo)}</b><div class="xs mut cortar">${e(i.conteudo)}</div></a><button class="ibtn" style="width:34px;height:34px" data-act="editLink" data-id="${e(i.id)}" aria-label="Editar link">✎</button></div>`
    : `<div class="li" data-act="verAnexo" data-id="${e(i.id)}"><img class="mini" data-img="${e(i.conteudo)}" alt=""><div class="sp"><b>${e(i.titulo)}</b><div class="xs mut">foto · ${dm(i.data)}</div></div></div>`).join('')}</div>`
    : '<div class="xs mut" style="padding:0 4px">Nada ainda. Guarde links (Drive, Notion, vídeo) e fotos.</div>'}`;
}
const novoAnexo = (pid, tipo, titulo, conteudo) => ({ id: uid('i'), projeto_id: pid, tipo, titulo, conteudo, feito: false, data: today(), prazo: '', ordem: T('Projetos_Itens').filter(i => i.projeto_id === pid).length + 1 });
function folhaLink(pid, it) {
  it = it || {};
  folha(`<h2>${it.id ? 'Editar link' : 'Novo link'}</h2><form onsubmit="return false">
  <label class="f">Endereço</label><input name="url" inputmode="url" value="${e(it.conteudo || '')}" placeholder="Cole o link aqui">
  <label class="f">Nome (opcional)</label><input name="titulo" value="${e(it.titulo || '')}" placeholder="Ex.: Roteiro no Drive">
  <div style="height:16px"></div><button class="btn full" data-act="salvarLink" data-id="${e(it.id || '')}" data-p="${e(pid)}">Salvar</button>
  ${it.id ? `<div style="height:8px"></div><button class="btn danger full" data-act="tirarItem" data-id="${e(it.id)}">Excluir</button>` : ''}</form>`);
}

/* ---------- Modo caveira (projeto sugerido) ---------- */
const CAVEIRA = { nome: 'Modo caveira', emoji: '💀', cor: '#FF4D5E', desc: 'Meu compromisso de disciplina', tarefas: [] };
// o molde que a desenvolvedora publicar substitui o de fábrica
const caveiraMolde = () => Object.assign({}, CAVEIRA, lerJson(localStorage.getItem('msw_molde') || '', {}));
const meuCaveira = () => CONTAS.temCaveira() && (projetosVivos().find(p => cfg('sugerido|caveira') === p.id) || projetosVivos().find(p => /^modo caveira$/i.test(String(p.nome || '').trim())));
const diasFeitos = id => new Set(T('Projetos_Checks').filter(c => c.projeto_id === id && c.item === 'dia' && B(c.feito)).map(c => String(c.data)));
function seqAtual(id) { const f = diasFeitos(id), hoje = today(); let n = 0, d = f.has(hoje) ? hoje : addDays(hoje, -1); while (f.has(d) && n < 2000) { n++; d = addDays(d, -1); } return n; }
function maiorSeq(id) {
  let melhor = 0, n = 0, ant = '';
  [...diasFeitos(id)].sort().forEach(d => { n = ant && addDays(ant, 1) === d ? n + 1 : 1; ant = d; melhor = Math.max(melhor, n); });
  return melhor;
}
const META_CAVEIRA = 30;
function conferirCaveira(id) {
  if (cfg('caveira30')) return;
  const p = meuCaveira(); if (!p || p.id !== id || maiorSeq(id) < META_CAVEIRA) return;
  setCfg('caveira30', today());
  folha(`<div class="pedok"><img src="icon-ouro-192.png" alt="" width="96" height="96"><h2>Mês de caveira fechado 👑</h2><p class="mut">30 dias seguidos. Você desbloqueou o visual Caveira de Ouro.</p>
    <button class="btn full" data-act="visual" data-v="ouro">Usar agora</button></div>`);
}
const botaoSugeridos = () => `<a class="card row sugeridos" href="#/sugerido" style="display:flex"><span style="font-size:22px">✨</span><div class="sp"><b>Projetos sugeridos</b><div class="xs mut">Modo caveira</div></div><span class="mut">›</span></a>`;
function vSugerido() {
  const m = caveiraMolde(), meu = meuCaveira(), seq = meu ? seqAtual(meu.id) : 0, falta = Math.max(0, META_CAVEIRA - seq);
  const linha = (ico, t, x) => `<div class="li" style="align-items:flex-start"><span style="font-size:20px">${ico}</span><div class="sp"><b>${t}</b><div class="sm mut">${x}</div></div></div>`;
  return topo('Modo caveira', { voltar: true }) + `<div class="card cav"><div class="cav-ico">💀</div><h2>Modo caveira</h2><p class="mut sm">Um mês de disciplina, um dia de cada vez.</p></div>
  <div class="card list">
    ${linha('✅', 'Check todo dia', 'Cumpriu o combinado, marca. 30 dias seguidos fecham o mês.')}
    ${linha('📋', 'Tarefas', 'O que você precisa fazer, separado em pendentes e concluídas.')}
    ${linha('💭', 'Reflexões', 'O que você aprendeu no caminho. Ficam só com você.')}
    ${linha('👑', 'Prêmio', 'Fechou o mês, libera o visual Caveira de Ouro, só seu.')}
  </div>
  ${(m.tarefas || []).length ? `<div class="lbl">Tarefas do desafio</div><div class="card list">${m.tarefas.map(t => `<div class="li sm">${e(t)}</div>`).join('')}</div>` : ''}
  ${meu ? `<a class="btn full" href="#/projeto/${e(meu.id)}">Abrir meu Modo caveira</a><p class="xs mut" style="text-align:center">${cfg('caveira30') ? 'Prêmio já conquistado 👑' : `${seq} ${seq === 1 ? 'dia seguido' : 'dias seguidos'} · faltam ${falta}`}</p>`
    : '<button class="btn full" data-act="comecarCaveira">Começar meu Modo caveira</button>'}<div style="height:16px"></div>`;
}
// traz as tarefas novas do molde pro projeto da pessoa; o que ela apagou não volta
function aplicarMolde(molde) {
  const p = meuCaveira(); if (!p || !molde || !Array.isArray(molde.tarefas)) return false;
  const vistos = lerJson(cfg('sg_vistos'), []), ids = molde.tarefas.map(t => 'sg_' + hash(t));
  const itens = T('Projetos_Itens').filter(i => i.projeto_id === p.id);
  let mudou = false;
  molde.tarefas.forEach((t, k) => {
    if (vistos.includes(ids[k]) || itens.some(i => i.id === ids[k] || String(i.titulo).trim() === String(t).trim())) return;
    put('Projetos_Itens', Object.assign(novoAnexo(p.id, 'meta', t, ''), { id: ids[k] })); mudou = true;
  });
  itens.filter(i => String(i.id).startsWith('sg_') && !ids.includes(i.id) && !B(i.feito)).forEach(i => { apaga('Projetos_Itens', i); mudou = true; });
  const todos = [...new Set(vistos.concat(ids))];
  if (todos.length !== vistos.length) setCfg('sg_vistos', JSON.stringify(todos));
  return mudou;
}
// a desenvolvedora mexeu no Modo caveira dela: manda o molde novo (só no app com contas)
function mudouProjeto(id) {
  const p = meuCaveira();
  if (p && p.id === id && typeof CONTAS !== 'undefined' && CONTAS.publicarMolde) CONTAS.publicarMolde();
}
const moldeDoMeu = p => ({ desc: p.descricao || CAVEIRA.desc, tarefas: T('Projetos_Itens').filter(i => i.projeto_id === p.id && i.tipo === 'meta').sort((a, b) => num(a.ordem) - num(b.ordem)).map(i => String(i.titulo)) });

/* ---------- visual conquistado ---------- */
// a desenvolvedora testa tudo: nada fica trancado pra ela
function soDev() { return typeof CONTAS !== 'undefined' && CONTAS.ehDev(); }
const visualAtual = () => cfg('visual') === 'ouro' && (cfg('caveira30') || soDev()) ? 'ouro' : '';
function blocoVisual() {
  const livre = !!cfg('caveira30') || soDev(), a = visualAtual();
  const op = (v, img, nome, sub) => `<button type="button" class="est-icone ${a === v ? 'on' : ''}" data-act="visual" data-v="${v}">${img}<span><b>${nome}</b><small>${sub}</small></span></button>`;
  return `<div class="lbl">Visual do app</div>
    ${op('', '<img src="icon-classica-192.png" alt="">', 'Padrão', 'As cores que você escolheu')}
    ${livre ? op('ouro', '<img src="icon-ouro-192.png" alt="">', 'Caveira de Ouro', 'Conquistado no Modo caveira') : op('trancado', `<i>${svgCadeado}</i>`, 'Visual secreto', 'Feche um mês de Modo caveira')}`;
}

/* ---------- toques ---------- */
const PROJETO_ACT = {
  novoLink: d => folhaLink(d.id),
  editLink: d => { const i = T('Projetos_Itens').find(x => x.id === d.id); if (i) folhaLink(i.projeto_id, i); },
  salvarLink: d => {
    const f = formDados(), url = f.url.trim(); if (!url) return toast('Cole o link');
    const base = d.id ? T('Projetos_Itens').find(x => x.id === d.id) : novoAnexo(d.p, 'link', '', '');
    let nome = f.titulo.trim(); if (!nome) { try { nome = new URL(urlCerta(url)).hostname.replace(/^www\./, ''); } catch (err) { nome = 'Link'; } }
    put('Projetos_Itens', Object.assign({}, base, { titulo: nome, conteudo: url })); fecharTudo(); render();
  },
  verAnexo: d => {
    const i = T('Projetos_Itens').find(x => x.id === d.id); if (!i) return;
    folha(`<h2>${e(i.titulo)}</h2><img data-img="${e(i.conteudo)}" alt="" style="width:100%;border-radius:14px;margin:8px 0">
      <button class="btn danger full" data-act="tirarItem" data-id="${e(i.id)}">Excluir</button>`);
  },
  comecarCaveira: () => {
    const m = caveiraMolde(), id = uid('p');
    put('Projetos', { id, nome: m.nome, descricao: m.desc, icone: 'emoji', emoji: m.emoji, cor: m.cor, modelo: 'desafio', status: 'ativo', tipo: 'projeto', lembrete: '', na_inicial: true, criado_em: today(), excluido_em: '' });
    setCfg('sugerido|caveira', id);
    (m.tarefas || []).forEach(t => put('Projetos_Itens', Object.assign(novoAnexo(id, 'meta', t, ''), { id: 'sg_' + hash(t) })));
    location.hash = '#/projeto/' + id;
  },
  visual: d => {
    if (d.v === 'trancado') return toast('Feche um mês de Modo caveira pra liberar');
    setCfg('visual', d.v || 'padrao'); fecharTudo(); aplicarTema(); pedirIconeNoCelular(); render(); toast('Visual trocado');
  },
  modelosGerir: () => {
    const l = Object.entries(modelosMeus());
    folha(`<h2>Meus modelos</h2><div class="card list">${l.map(([k, m]) => `<div class="li"><span class="sp">${e(m.nome)}</span><button class="btn sm danger" data-act="apagarModelo" data-id="${e(k)}">Apagar</button></div>`).join('') || '<div class="li sm mut">Nenhum.</div>'}</div>`);
  },
  apagarModelo: d => {
    if (T('Projetos').some(p => p.modelo === d.id)) return toast('Tem projeto usando esse modelo');
    const m = modelosMeus(); delete m[d.id]; setCfg('modelos', JSON.stringify(m)); fecharTudo(); render(); toast('Modelo apagado');
  }
};
const PROJETO_ON = {
  anexoFoto: async (d, el) => {
    const arq = el.files[0]; if (!arq) return;
    toast('Guardando a foto…');
    const img = await lerImagem(arq, 1400);
    putImg('Projetos_Itens', novoAnexo(d.id, 'anexo', arq.name.replace(/\.\w+$/, '').slice(0, 40) || 'Foto', ''), 'conteudo', img);
    render();
  }
};
