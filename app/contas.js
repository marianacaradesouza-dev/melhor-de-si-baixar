/* Contas: cada pessoa com a sua senha. Os dados saem do celular já embaralhados.
   Só liga quando existe o endereço do servidor; sem isso o app funciona como sempre. */
const CONTAS_PADRAO = 'https://script.google.com/macros/s/AKfycbxzPmCrNHpul9G9HFi3NdxwKFEhO2dwwZLg2anIStQwmnezCW49TCysDCIcAcVvaoAmmA/exec';
const CONTAS_URL = localStorage.getItem('msw_contas_url') || CONTAS_PADRAO;
const CONTA_LS = 'msw_conta', CONTRATO_V = '5';
const DONA = 'dona@melhordesi.local'; // conta da desenvolvedora: sem plano e fora da lista de usuários
const CHAVE_DEV = /^[0-9a-f]{32}$/i;
const CONTRATO_TITULO = 'Termo de Responsabilidade';
const CONTRATO_INTRO = 'Este termo é entre você e Mariana Cara de Souza, desenvolvedora do Melhor de Si. Ao tocar em Aceito, você concorda com o que está aqui.';
// cada item: título e blocos; texto é parágrafo, lista é lista, **assim** é negrito
const CONTRATO = [
  ['Seus dados são criptografados',
    'O que você anota no dia a dia e as fotos que você envia são **criptografados** antes de sair do seu celular. A desenvolvedora é **só o banco de dados**: ela guarda, mas **não consegue ler**.',
    'São criptografados:',
    ['o que você escrever no dia a dia: nome ou apelido, idade, altura, peso, alergias, alimentação, treinos, sono, rotina, hábitos, projetos, metas, anotações e finanças (parte são dados de saúde)',
      'as fotos que você enviar'],
    'A chave é a **senha de proteção**, que você cria. A desenvolvedora não tem essa senha.'],
  ['Informações a que a desenvolvedora tem acesso',
    ['seu e-mail, que também pode ser usado pra falar com você sobre a conta e o pagamento',
      'as datas da conta e do pagamento',
      'o seu número de entrada (#1, #2, #3…)',
      'o valor da sua mensalidade e o registro dos pagamentos (esse registro fica guardado mesmo se a conta for apagada)',
      'o nome de quem pagou, quando você informa um pagamento',
      'as tentativas de senha errada',
      'este termo, com o seu aceite',
      'o nome e o nível dos cursos que você pedir']],
  ['Suas responsabilidades',
    ['Guardar a sua senha e não contar a ninguém. Com o app instalado, ela aparece no Perfil; se desinstalar ou trocar de celular e esquecer, os dados não podem ser recuperados.',
      'Conferir o que você anota: os valores e informações são os que você digitar.',
      'Manter um plano ativo.']],
  ['Responsabilidades da desenvolvedora',
    ['Guardar só o que está nos itens 1 e 2.',
      'Não vender nem repassar os seus dados.']],
  ['Finanças e saúde',
    ['O app não se liga a nenhum banco. Os valores servem só pra sua organização: não são extrato nem conselho financeiro.',
      'O app não substitui médico nem nutricionista.',
      'Se você conectar um relógio pela Conexão Saúde, o app lê **passos, sono e batimentos** pra te mostrar e pra marcar os hábitos que você ligar aos passos. Essas leituras ficam **só no seu celular**: a desenvolvedora não recebe.']],
  ['Plano', 'O app só funcionará com um plano ativo.'],
  ['Seus direitos', 'Você pode ver seus dados no app e apagar a conta e os dados quando quiser, no Perfil.'],
  ['Cópia deste termo', 'A desenvolvedora tem acesso a uma cópia deste termo, com o seu e-mail, a data e a hora do aceite. Essa cópia fica guardada mesmo se a conta for apagada.'],
  ['Contato', 'Mariana Cara de Souza · Add.Suporte.Melhor.de.si@gmail.com']
];
const contratoTexto = () => [CONTRATO_TITULO.toUpperCase() + ' · Melhor de Si', CONTRATO_INTRO]
  .concat(CONTRATO.map(([t, ...bl], i) => `${i + 1}. ${t}\n` + bl.map(b => Array.isArray(b) ? b.map(x => '• ' + x).join('\n') : b).join('\n')))
  .join('\n\n').replace(/\*\*/g, '');

// Pix copia e cola (padrão BR Code do Banco Central): chave, valor e nome de quem recebe.
// O número de entrada vai junto (identificador e recado): se o banco dela mostrar, aparece no extrato.
function pixCodigo(p) {
  const limpa = (t, n) => String(t || '').normalize('NFD').replace(/[^\x20-\x7E]/g, '').trim().slice(0, n);
  const campo = (id, v) => id + String(v.length).padStart(2, '0') + v;
  const conta = campo('00', 'br.gov.bcb.pix') + campo('01', p.pix), recado = p.num ? campo('02', 'Usuario ' + p.num) : '';
  const t = campo('00', '01') + campo('26', conta.length + recado.length <= 99 ? conta + recado : conta) + campo('52', '0000') + campo('53', '986')
    + campo('54', (p.valor / 100).toFixed(2)) + campo('58', 'BR') + campo('59', limpa(p.nome, 25)) + campo('60', limpa(p.cidade, 15))
    + campo('62', campo('05', p.num ? 'USUARIO' + p.num : '***')) + '6304';
  return t + pixCrc(t);
}
function pixCrc(t) {
  let c = 0xFFFF;
  for (let i = 0; i < t.length; i++) { c ^= t.charCodeAt(i) << 8; for (let b = 0; b < 8; b++) c = (c & 0x8000 ? (c << 1) ^ 0x1021 : c << 1) & 0xFFFF; }
  return c.toString(16).toUpperCase().padStart(4, '0');
}
// contato por e-mail: abre o app de e-mail do celular, sem pedir telefone de ninguém
const SUPORTE = 'Add.Suporte.Melhor.de.si@gmail.com';
const carta = (para, assunto, corpo) => `mailto:${encodeURIComponent(para).replace(/%40/g, '@')}?subject=${encodeURIComponent(assunto)}${corpo ? '&body=' + encodeURIComponent(corpo) : ''}`;
const reaisDe = centavos => 'R$ ' + (centavos / 100).toFixed(2).replace('.', ',');
const diaBr = d => d ? d.split('-').reverse().join('/') : 'nunca';
const tabelaPag = linhas => `<table class="hist"><tr><th>Mês/Ano</th><th>Valor</th></tr>${linhas.map(l => `<tr><td>${diaBr(l.mes)}</td><td>${reaisDe(l.valor)}</td></tr>`).join('')}</table>`;

const CONTAS = (() => {
  const ler = () => { try { return JSON.parse(localStorage.getItem(CONTA_LS)) || null; } catch (err) { return null; } };
  const guardar = c => localStorage.setItem(CONTA_LS, JSON.stringify(c));
  let tela = 'oi', erro = '', ocupada = false, admin = null, ultimoEmail = '', chaveDev = '', pixAdmin = null, recebido = [], abaUsu = 'contas', libInfo = null; const libAberta = new Set();
  // o que o servidor diz sobre o plano (servidor antigo não manda acessoAte nem plano)
  const doPlano = j => ({ pagoAte: j.pagoAte, acessoAte: j.acessoAte || j.pagoAte, plano: j.plano || null, conferir: j.conferir || 0, caveira: j.caveira === false ? false : true, libera: j.libera || {} });

  /* ---------- embaralhar ---------- */
  const enc = new TextEncoder(), dec = new TextDecoder();
  const b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); };
  const bin = s => Uint8Array.from(atob(s), x => x.charCodeAt(0));
  async function derivar(senha, sal) {
    const base = await crypto.subtle.importKey('raw', enc.encode(senha), 'PBKDF2', false, ['deriveBits']);
    const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: bin(sal), iterations: 310000 }, base, 512));
    return { chave: b64(bits.slice(0, 32)), prova: b64(bits.slice(32)) }; // a chave nunca sai do celular
  }
  const aes = c => crypto.subtle.importKey('raw', bin(c), 'AES-GCM', false, ['encrypt', 'decrypt']);
  async function fechar(obj, chave) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const x = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await aes(chave), enc.encode(JSON.stringify(obj)));
    // o pacote pode ter alguns MB: quem converte é o navegador, sem parar os toques na tela
    const texto = await new Promise((ok, erro) => { const f = new FileReader(); f.onload = () => ok(f.result.slice(f.result.indexOf(',') + 1)); f.onerror = () => erro('interno'); f.readAsDataURL(new Blob([x])); });
    return 'v1.' + b64(iv) + '.' + texto;
  }
  async function abrir(blob, chave) {
    const [, iv, x] = blob.split('.');
    return JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bin(iv) }, await aes(chave), bin(x))));
  }

  async function api(a, dados = {}) {
    let j;
    try { j = await (await fetch(CONTAS_URL, { method: 'POST', body: JSON.stringify({ a, ...dados }) })).json(); }
    catch (err) { throw 'rede'; }
    if (!j.ok) throw j.erro;
    return j;
  }
  const eu = () => { const c = ler(); return { email: c.email, ficha: c.ficha }; };
  const MSG = { pagador: 'Escreve o nome de quem pagou.', pix: 'Confira a chave, o nome, a cidade e o valor.', rede: 'Sem internet agora. Tenta de novo.', senha: 'E-mail ou senha não batem.', existe: 'Esse e-mail já tem conta. Toque em "Já tenho conta".', email: 'Confere o e-mail.', espere: 'Muitas tentativas. Espera 15 minutos.', chave: 'Chave errada.', antigo: 'O app antigo não respondeu. Confira a chave.', dona: 'Senha não bate.', acao: 'Falta atualizar o servidor.', grande: 'Seus dados ficaram grandes demais (muitas fotos).', versao: 'Os dados mudaram no servidor enquanto salvava.', interno: 'O servidor deu um erro.', formato: 'O servidor não aceitou o arquivo.', pagamento: 'A conta está sem plano ativo.' };

  /* ---------- pedidos de curso e o Modo caveira publicado ---------- */
  const FILA_CURSOS = 'msw_cursos_fila';
  const filaCursos = () => lerJson(localStorage.getItem(FILA_CURSOS) || '', []);
  async function mandarCursos() {
    if (!ler()) return;
    let fila = filaCursos();
    while (fila.length) {
      const p = fila[0];
      try { await api('curso', { ...eu(), ...p }); }
      catch (err) { if (err === 'rede' || err === 'acao' || err === 'interno' || err === 'entre') return; } // fica pra depois
      fila = filaCursos().slice(1); localStorage.setItem(FILA_CURSOS, JSON.stringify(fila));
    }
  }
  function pedirCurso(id, nome, nivel) {
    if (!CONTAS_URL || !ler()) return;
    localStorage.setItem(FILA_CURSOS, JSON.stringify(filaCursos().concat({ curso: chaveCurso(nome), nome, nivel }).slice(-20)));
    mandarCursos();
  }
  let cursosCache = null, cursosVez = 0;
  async function carregarCursos() {
    cursosVez = Date.now();
    try { cursosCache = { lista: (await api('cursos', { chave: chaveAdmin() })).cursos }; }
    catch (err) { cursosCache = { aviso: err === 'acao' ? 'Aqui aparecem só os seus. Pra somar os pedidos de todo mundo, falta atualizar o servidor.' : err === 'rede' ? 'Sem internet: mostrando os deste celular.' : 'Não deu pra buscar os pedidos de todo mundo.' }; }
    if (location.hash === '#/pedidos') render();
  }
  // só a desenvolvedora vê a soma de todo mundo; os outros aparelhos ficam com a lista local
  function cursos() {
    if (!CONTAS_URL || !chaveAdmin()) return null;
    if (Date.now() - cursosVez > 30000) carregarCursos();
    return cursosCache || { carregando: true, lista: [] };
  }
  const mexerCurso = (a, dados) => api(a, { chave: chaveAdmin(), ...dados }).then(() => { cursosVez = 0; if (location.hash === '#/pedidos') render(); }).catch(() => toast('Não deu pra mudar no servidor'));
  let publicarDepois = null;
  function publicarMolde() {
    if (!CONTAS_URL || !chaveAdmin()) return;
    clearTimeout(publicarDepois);
    publicarDepois = setTimeout(() => { const p = meuCaveira(); if (p) api('publicarModelo', { chave: chaveAdmin(), modelo: JSON.stringify(moldeDoMeu(p)) }).catch(() => {}); }, 2500);
  }
  let moldeVez = 0;
  async function buscarMolde() {
    if (chaveAdmin() || Date.now() - moldeVez < 3600000) return;
    moldeVez = Date.now();
    try {
      const j = await api('modelo', eu()); if (!j.modelo) return;
      localStorage.setItem('msw_molde', j.modelo);
      if (aplicarMolde(lerJson(j.modelo, null))) redesenhar();
    } catch (err) { /* servidor antigo ou sem internet: fica o molde que já tem */ }
  }

  /* ---------- cópia dos dados ---------- */
  // o servidor aceita 8 MB já embaralhado (cresce 1/3): o que não couber de foto fica só neste celular
  async function fotos() {
    const out = {};
    let sobra = 6e6 - JSON.stringify(DB.t).length;
    if (!temCache()) return out;
    const c = await caches.open(IMGC);
    for (const req of await c.keys()) {
      const r = await c.match(req), bl = await r.blob();
      const url = await new Promise(ok => { const f = new FileReader(); f.onload = () => ok(f.result); f.readAsDataURL(bl); });
      if (url.length > sobra) continue;
      sobra -= url.length; out[new URL(req.url).pathname] = url;
    }
    return out;
  }
  async function porFotos(f) {
    if (!temCache() || !f) return;
    const c = await caches.open(IMGC);
    for (const [k, v] of Object.entries(f)) await c.put(k, new Response(await (await fetch(v)).blob()));
  }
  async function puxar() {
    const c = ler(), j = await api('baixar', eu());
    if (j.blob) {
      const d = await abrir(j.blob, c.chave);
      DB.t = d.t || {}; DB.outbox.forEach(aplicaLocal); await porFotos(d.fotos); salvar();
    }
    guardar({ ...ler(), versao: j.versao, ...doPlano(j) });
  }
  async function empurrar() {
    const enviados = DB.outbox.slice(), c = ler();
    const blob = await fechar({ t: DB.t, fotos: await fotos() }, c.chave);
    const j = await api('salvar', { ...eu(), versao: c.versao, blob });
    const set = new Set(enviados); DB.outbox = DB.outbox.filter(o => !set.has(o));
    DB.meta.ultima = Date.now(); DB.meta.erro = ''; salvar();
    guardar({ ...ler(), versao: j.versao, ...doPlano(j) });
  }
  let rodando = false;
  async function sync() {
    if (!ler() || rodando || !navigator.onLine) return statusSync();
    rodando = true;
    try {
      const s = await api('estado', eu()), antes = JSON.stringify([ler().pagoAte, ler().plano]);
      guardar({ ...ler(), ...doPlano(s) });
      // na aba Pagamento: se a confirmação chegou, a tela acompanha (sem apagar o que está sendo digitado)
      if (location.hash === '#/pagamento' && JSON.stringify([ler().pagoAte, ler().plano]) !== antes && !($('#pagador') && $('#pagador').value)) render();
      if (s.ativa) {
        if (s.versao !== ler().versao) { await puxar(); manutencao(); if (!DB.outbox.length) redesenhar(); }
        if (DB.outbox.length) await empurrar();
        // conta que já está em dia com o servidor e ainda não tem as frases do app
        if (s.versao === ler().versao) semearFrases();
        await mandarCursos();
        if (s.versao === ler().versao) await buscarMolde();
      }
      if (bloqueada() !== !!document.querySelector('.trancada')) render();
      if (DB.meta.erro) { DB.meta.erro = ''; salvar(); } // deu certo: o aviso de um erro antigo sai da tela
    } catch (err) {
      if (err === 'entre') { sairDaqui(); render(); }
      else { DB.meta.erro = String(err); salvar(); }
    } finally { rodando = false; statusSync(); }
  }
  const bloqueada = () => { const c = ler(); if (!c) return false; const ate = c.acessoAte || c.pagoAte; return !(ate && ate >= today()); };
  function sairDaqui() { localStorage.removeItem(CONTA_LS); localStorage.removeItem(LS); localStorage.removeItem(REL_LS); DB = carregar(); tela = 'oi'; erro = ''; }

  /* ---------- telas de entrada ---------- */
  const cabeca = '<div class="entrada-topo"><img src="icon-192.png" alt="" data-act="ctSegredo"><h1>Melhor de Si</h1></div>';
  const aviso = () => erro ? `<p class="entrada-erro">${e(erro)}</p>` : '';
  const campos = confirmar => `<label class="f">E-mail</label><input name="email" type="email" autocomplete="username" autocapitalize="off" value="${e(ultimoEmail)}">
    <label class="f">${confirmar ? 'Escolha uma senha pra proteger seus dados' : 'Sua senha'}</label><input name="senha" type="password" autocomplete="${confirmar ? 'new-password' : 'current-password'}">
    ${confirmar ? '<label class="f">Repita a senha</label><input name="senha2" type="password" autocomplete="new-password"><p class="sm mut">Mínimo de 8 caracteres. <b>Anote.</b> Se desinstalar o app e esquecer, não tem como recuperar.</p>' : ''}`;
  const rico = t => e(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  function telaEntrada() {
    if (tela === 'contrato') return cabeca + `<div class="card contrato"><header><h2 class="disp">${e(CONTRATO_TITULO)}</h2><p>${e(CONTRATO_INTRO)}</p></header>${CONTRATO.map(([t, ...bl], i) => `<section class="${i ? '' : 'destaque'}"><h3><span>${i + 1}</span>${e(t)}</h3>${bl.map(b => Array.isArray(b) ? `<ul>${b.map(x => `<li>${rico(x)}</li>`).join('')}</ul>` : `<p>${rico(b)}</p>`).join('')}</section>`).join('')}</div>
      <label class="aceite"><input type="checkbox" id="aceito"><span>Li e <b>aceito</b>, inclusive o uso dos meus dados de saúde (peso, altura, idade, alergias, alimentação, treinos, sono, passos e batimentos).</span></label>
      ${aviso()}<button class="btn full" data-act="ctAceitar">Aceito</button><button class="btn ghost full" data-act="ctRecusar">Sair</button>`;
    if (tela === 'dona') return cabeca + `<form class="card" id="fDona" onsubmit="return false"><h2 class="disp">Desenvolvedora</h2><label class="f">Sua senha</label><input name="s" type="password" autocomplete="current-password"><p class="sm mut">Primeira vez? Cole aqui a chave de desenvolvedora.</p>${aviso()}<button class="btn full" data-act="ctDona" ${ocupada ? 'disabled' : ''}>${ocupada ? 'Um instante…' : 'Entrar'}</button></form>
      <button class="btn ghost full" data-act="ctVoltar">Voltar</button>`;
    if (tela === 'recusou') return cabeca + '<div class="card empty">Sem aceitar o termo não dá pra usar o app. Nada seu foi enviado.<br><br><button class="btn sm ghost" data-act="ctVoltar">Voltar</button></div>';
    if (tela === 'nova' || tela === 'entrar') {
      const nova = tela === 'nova';
      return cabeca + `<form class="card" id="fConta" onsubmit="return false"><h2 class="disp">${nova ? 'Criar conta' : 'Entrar'}</h2>${campos(nova)}${aviso()}
        <button class="btn full" data-act="${nova ? 'ctCriar' : 'ctEntrar'}" style="margin-top:14px" ${ocupada ? 'disabled' : ''}>${ocupada ? 'Um instante…' : nova ? 'Criar conta' : 'Entrar'}</button></form>
        <button class="btn ghost full" data-act="ctVoltar">Voltar</button>`
        + (nova ? '' : '<p class="mut sm">Esqueceu a senha? Não dá pra recuperar os dados. Pra recomeçar do zero, mande um e-mail <b>do mesmo endereço da conta</b> para Add.Suporte.Melhor.de.si@gmail.com.</p>');
    }
    // pelo site (sem a ponte do Android) aparece a terceira opção, embaixo no meio: o manual pra baixar o app
    return cabeca + `<button class="btn full" data-act="ctNova">Criar conta</button><button class="btn ghost full" data-act="ctJa">Já tenho conta</button>${window.MSApp ? '' : '<a class="baixar-app" href="../baixar.html"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>Baixar app</a>'}`;
  }
  // pop-up depois de "Informar pagamento": com a logo, pra ficar claro que é mesmo o app avisando (e não só um toast que passa rápido)
  function popInformado(ate) {
    folha(`<div style="text-align:center;padding:6px 6px 2px">
    <img src="icon-192.png" alt="" style="width:64px;height:64px;border-radius:16px;margin-bottom:10px">
    <h2 class="disp" style="margin:0 0 8px">Melhor de Si</h2>
    <p class="mut" style="line-height:1.5;margin:0 0 16px">${ate ? `A equipe vai verificar seu pagamento em até 3 dias. Enquanto isso o app já está liberado, até <b>${diaBr(ate)}</b>. Se não for confirmado até lá, o app fica bloqueado de novo.` : 'A equipe vai verificar seu pagamento. Assim que for confirmado, o app abre.'}</p>
    <button class="btn full" data-act="fechar">Entendi</button></div>`);
  }
  function telaBloqueio() {
    const c = ler();
    return cabeca + `<div class="card empty trancada"><h2 class="disp">${c.pagoAte ? 'Seu plano venceu' : 'Falta um plano ativo'}</h2>
      <p>${c.pagoAte ? 'Venceu em ' + c.pagoAte.split('-').reverse().join('/') + '.' : 'Sua conta foi criada.'} Assim que o pagamento for confirmado, o app abre.</p>
      <p class="sm mut">${e(c.email)}</p>${c.plano && c.plano.num ? `<p class="numero">🎉 Parabéns, você é o usuário <b>#${e(c.plano.num)}</b>!</p>` : ''}</div>
      ${blocoPagar()}${cartaoContato()}
      <button class="btn full${c.plano && c.plano.pix ? ' ghost' : ''}" data-act="ctAtualizar">${c.plano && c.plano.pix ? 'Já confirmaram? Atualizar' : 'Já paguei, atualizar'}</button><button class="btn ghost full" data-act="ctSair">Sair desta conta</button><button class="btn ghost full" data-act="ctApagar">Apagar minha conta</button>`
      + (chaveAdmin() ? '<a class="btn ghost full" href="#/usuarios">Usuários</a>' : '');
  }

  /* ---------- falar com o suporte ---------- */
  const linkSuporte = () => { const c = ler(), n = c && c.plano && c.plano.num; return carta(SUPORTE, 'Melhor de Si' + (n ? ' · usuário #' + n : '')); };
  const cartaoContato = () => `<div class="card contato"><p class="sm" style="margin-top:0">Dúvida ou problema? Fale com a gente.</p>
    <a class="btn full ghost" href="${e(linkSuporte())}">✉ Falar com o suporte</a>
    <div class="row" style="margin-top:8px"><span class="xs mut sp usu-email">${SUPORTE}</span><button type="button" class="btn sm ghost" data-act="copiar" data-v="${SUPORTE}">Copiar</button></div></div>`;

  /* ---------- pagar e informar ---------- */
  function blocoPagar() {
    const c = ler(), p = c && c.plano; if (!p || !p.pix) return '';
    return `<div class="card pagar"><div class="xs mut">Sua mensalidade</div><h2 class="disp">${reaisDe(p.valor)}</h2>
      <button type="button" class="btn full" data-act="ctPixCopiar">Copiar Pix copia e cola</button>
      <p class="xs mut">No banco, quem recebe aparece como <b>${e(p.nome)}</b>.</p>
      ${p.informou ? `<p class="sm"><b>Pagamento informado em ${diaBr(p.informou)}.</b> ${p.provisorio && p.provisorio >= today() ? `Liberado até ${diaBr(p.provisorio)} enquanto conferimos.` : 'Aguardando a confirmação.'}</p>`
        : `<p class="sm">Depois de pagar, avise aqui:</p>
          <label class="f" style="margin-top:0">Nome de quem pagou</label><input id="pagador" maxlength="60" autocomplete="off" placeholder="Como aparece no banco">
          <label class="f">Sua senha do app</label><input id="pagSenha" type="password" autocomplete="current-password">
          <button type="button" class="btn full ghost" data-act="ctInformar" style="margin-top:12px">Informar pagamento</button>`}</div>`;
  }
  // o que aparece na aba "Pagamento" do menu
  function vPagamento() {
    const c = ler(), p = c && c.plano;
    if (!p || c.dona) return topo('Pagamento', { voltar: true }) + '<div class="card empty">Nada pra pagar por aqui.</div>';
    return topo('Pagamento', { voltar: true })
      + `<div class="card">${p.num ? `<p class="numero" style="margin-top:0">Você é o usuário <b>#${e(p.num)}</b></p>` : ''}<p class="sm mut">${c.pagoAte ? 'Pago até ' + diaBr(c.pagoAte) : 'Ainda sem pagamento confirmado'}</p></div>`
      + (blocoPagar() || '<div class="card empty">O pagamento por aqui ainda não foi configurado.</div>')
      + `<div class="lbl">Histórico</div><div class="card">${p.historico && p.historico.length ? tabelaPag(p.historico) : '<p class="sm mut">Nenhum pagamento confirmado ainda.</p>'}</div>`
      + cartaoContato();
  }
  const resumoPagamento = () => {
    const c = ler(), p = c && !c.dona && c.plano; if (!p) return '';
    return p.informou ? 'Aguardando confirmação' : c.pagoAte ? 'Pago até ' + diaBr(c.pagoAte) : 'Pagar e informar';
  };

  /* ---------- tela da desenvolvedora ---------- */
  const marcadas = new Set();
  // apagar não tem volta: pede duas confirmações (no APK entra a digital aqui)
  function apagarContas(ids) {
    const alvo = admin.filter(u => ids.includes(u.id)); if (!alvo.length) return;
    if (!confirm(`Apagar ${plural(alvo.length, 'conta', 'contas')}?\n\n${alvo.map(u => u.email + (u.ativa ? ' (EM DIA!)' : '')).join('\n')}`)) return;
    if ((prompt('Não tem volta. Digite APAGAR pra confirmar:') || '').trim().toUpperCase() !== 'APAGAR') return toast('Nada foi apagado');
    return fazer(async () => {
      if (window.MSDigital && await window.MSDigital('Confirme sua digital pra apagar') === 'nao') return toast('Nada foi apagado');
      try { for (const u of alvo) { await api('zerar', { chave: chaveAdmin(), id: u.id }); marcadas.delete(u.id); } }
      finally { admin = null; }
      toast('Apagado');
    });
  }
  // a dona usa a própria sessão; a chave comprida não precisa ficar guardada no celular
  const chaveAdmin = () => { const c = ler(); return c && c.dona ? 'dona:' + c.ficha : localStorage.getItem('msw_admin') || ''; };
  async function carregarUsuarios() {
    try { const j = await api('usuarios', { chave: chaveAdmin() }); admin = j.usuarios; pixAdmin = j.pix || null; recebido = j.recebido || []; libInfo = j.lib || null; erro = ''; }
    catch (err) { erro = MSG[err] || 'Não deu certo.'; admin = null; if (err === 'chave') localStorage.removeItem('msw_admin'); }
    const c = ler(); if (c && c.dona && admin) guardar({ ...c, conferir: admin.filter(u => u.informou).length });
    render();
  }
  const numDe = u => u.num ? `<b class="usu-num">#${e(u.num)}</b>` : '';
  const linkFalar = (u, corpo) => ` <a class="falar" href="${e(carta(u.email, 'Melhor de Si' + (u.num ? ' · usuário #' + u.num : ''), corpo))}">✉ Falar</a>`;
  // liberada só pelos 3 dias, ainda sem a confirmação
  const conferindo = u => !!u.informou && !(u.pagoAte && u.pagoAte >= today());
  function vUsuarios() {
    if (!chaveAdmin()) return topo('Usuários', { voltar: true }) + `<form class="card" id="fAdmin" onsubmit="return false"><label class="f" style="margin-top:0">Chave da desenvolvedora</label><input name="chave" type="password">${aviso()}<button class="btn full" data-act="ctChave" style="margin-top:12px">Entrar</button></form>`;
    if (!admin) { if (!erro) carregarUsuarios(); return topo('Usuários', { voltar: true }) + (aviso() || '<div class="card empty">Carregando…</div>'); }
    const br = d => d ? d.split('-').reverse().join('/') : 'nunca';
    const velhas = admin.filter(u => u.faxina).length, n = admin.filter(u => marcadas.has(u.id)).length, pagas = admin.filter(u => u.ativa && !conferindo(u)).length;
    const informou = admin.filter(u => u.informou).sort((a, b) => a.informou.localeCompare(b.informou));
    const abas = !pixAdmin ? '' : `<div class="tabs"><a href="#" class="${abaUsu === 'contas' ? 'on' : ''}" data-act="ctAba" data-v="contas">Contas</a><a href="#" class="${abaUsu === 'informou' ? 'on' : ''}" data-act="ctAba" data-v="informou">Informou pagamento${informou.length ? ` (${informou.length})` : ''}</a></div>`;
    if (pixAdmin && abaUsu === 'informou') return topo('Usuários', { voltar: true }) + abas + (informou.map(cartaoInformou).join('') || '<div class="card empty">Ninguém informou pagamento.</div>')
      + '<p class="mut sm">Confira sempre no extrato do banco. Comprovante pode ser falsificado.</p>';
    return topo('Usuários', { voltar: true }) + abas + (pixAdmin && !pixAdmin.pix ? formPix() : '') + `<p class="mut sm">${plural(admin.length, 'conta', 'contas')} · ${pagas} em dia</p>`
      + admin.slice().sort((a, b) => Number(a.num || 0) - Number(b.num || 0) || a.ativa - b.ativa || a.email.localeCompare(b.email)).map(u => `<div class="card usu"><div class="row"><button class="marca" data-act="ctMarcar" data-id="${e(u.id)}" aria-pressed="${marcadas.has(u.id)}" aria-label="Selecionar">${marcadas.has(u.id) ? '✓' : ''}</button>${numDe(u)}<b class="sp usu-email">${e(u.email)}</b>${u.valor ? `<span class="usu-valor">${reaisDe(u.valor)}</span>` : ''}</div>
        <div class="xs mut" style="margin-top:6px"><span class="badge ${u.ativa ? 'ativo' : 'pausado'}">${!u.ativa ? 'Bloqueada' : conferindo(u) ? 'Conferindo' : 'Em dia'}</span> Pago até: ${br(u.pagoAte)}${u.faxina ? ' · <b>parada há 1 ano</b>' : ''}${linkFalar(u)}</div>
        ${u.historico && u.historico.length ? `<details class="hist-d"><summary>Histórico (${u.historico.length})</summary>${tabelaPag(u.historico)}</details>` : ''}
        <div class="row" style="margin-top:10px"><button class="btn sm sp" data-act="ctMes" data-id="${e(u.id)}">Pagou +1 mês</button><button class="btn sm ghost" data-act="ctCortar" data-id="${e(u.id)}">Bloquear</button><button class="btn sm ghost" data-act="ctZerar" data-id="${e(u.id)}">Apagar</button></div></div>`).join('')
      + (admin.length ? '' : '<div class="card empty">Ninguém se cadastrou ainda.</div>')
      + (velhas ? `<button class="btn ghost full" data-act="ctParadas">Selecionar ${plural(velhas, 'parada', 'paradas')} há 1 ano</button>` : '')
      + (n ? `<button class="btn full" data-act="ctLote">Apagar ${plural(n, 'selecionada', 'selecionadas')}</button>` : '')
      + (admin.length ? '<p class="mut sm">Apague só quem pediu por e-mail (do mesmo endereço da conta) ou está parada há 1 ano.</p>' : '')
      + (recebido.length ? `<div class="lbl">Recebido por mês</div><div class="card">${tabelaPag(recebido)}</div>` : '')
      + (pixAdmin && pixAdmin.pix ? formPix() : '');
  }
  /* ---------- Liberações: o que cada pessoa pode ver ---------- */
  // legado: o Modo caveira já vinha liberado pra todos e é bloqueado por pessoa (coluna própria no servidor)
  const RECURSOS = [
    { k: 'assistente', nome: 'Brisa (assistente)', desc: 'Falar ou escrever pra criar gasto, tarefa, evento, hábito e projeto.' },
    { k: 'rotinapro', nome: 'Rotina profissional', desc: 'Seletor Pessoal e Profissional na Rotina: itens mensais, fechamento com etapas, Aguardando, Manual e fechamento do dia.' },
    { k: 'pilares', nome: 'Caveira com os pilares', desc: 'Em construção. O desenho da caveira no Modo caveira, “Meus pilares” no Perfil e a escolha de pilar nos hábitos e na Rotina.', meu: true },
    { k: 'caveira', nome: 'Modo caveira', desc: 'Desafios, pop-ups e reflexões.', legado: true }
  ];
  const TIPOS_LIB = [
    ['eu', 'Privado', 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3'],
    ['teste', 'Usuários testes', 'M5 21V11a7 7 0 0 1 14 0v10l-2.3-2-2.4 2-2.3-2-2.3 2-2.4-2ZM9.5 10.5h.01M14.5 10.5h.01'],
    ['todos', 'Liberação total', 'M8.5 8a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0M5 20c1.2-4 4-5.5 7-5.5s5.8 1.5 7 5.5']
  ];
  const icone = d => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  document.addEventListener('toggle', ev => { const d = ev.target; if (d && d.dataset && d.dataset.lib) d.open ? libAberta.add(d.dataset.lib) : libAberta.delete(d.dataset.lib); }, true);
  // o servidor novo conhece os três tipos; o antigo só sim ou não, e só dos recursos que ele já tinha
  const nivelDe = f => libInfo && libInfo.nivel ? libInfo.nivel[f.k] || 'eu' : f.legado ? 'todos' : libInfo && libInfo.todos && libInfo.todos[f.k] ? 'todos' : 'eu';
  const podeTipo = (f, t) => !!libInfo && (libInfo.nivel ? f.k in libInfo.nivel : !f.legado && t !== 'teste' && !!libInfo.todos && f.k in libInfo.todos);
  const porPessoa = (u, f) => f.legado ? u.caveira !== false : !!(u.libera && u.libera[f.k]);
  function vLiberacoes() {
    const T = 'Liberações';
    if (!chaveAdmin()) return topo(T, { voltar: true }) + `<form class="card" id="fAdmin" onsubmit="return false"><label class="f" style="margin-top:0">Chave da desenvolvedora</label><input name="chave" type="password">${aviso()}<button class="btn full" data-act="ctChave" style="margin-top:12px">Entrar</button></form>`;
    if (!admin) { if (!erro) carregarUsuarios(); return topo(T, { voltar: true }) + (aviso() || '<div class="card empty">Carregando…</div>'); }
    const gente = admin.slice().sort((a, b) => Number(a.num || 0) - Number(b.num || 0) || a.email.localeCompare(b.email));
    const testes = gente.filter(u => u.testador).length, novoServidor = !!(libInfo && libInfo.nivel);
    const linha = (u, botao) => `<div class="row" style="margin-top:8px">${numDe(u)}<b class="sp usu-email">${e(u.email)}</b>${botao}</div>`;
    const cartao = f => {
      const nivel = nivelDe(f), conhece = !!libInfo && (novoServidor ? f.k in libInfo.nivel : f.legado || (!!libInfo.todos && f.k in libInfo.todos));
      const bolhas = `<div class="tipo-lbl">Tipo de liberação</div><div class="tipos">` + TIPOS_LIB.map(([t, nome, d]) =>
        `<div><button type="button" class="bolha" data-act="ctTipo" data-k="${f.k}" data-v="${t}" aria-pressed="${nivel === t}" aria-label="${nome}" ${podeTipo(f, t) || nivel === t ? '' : 'disabled'}>${icone(d)}</button><span>${nome}</span></div>`).join('') + '</div>';
      // o "pra mim" dos pilares fica no próprio app
      const eu = f.meu ? `<button class="btn full ${pilaresOn() ? 'ghost' : ''}" data-act="ctPilares" data-v="${pilaresOn() ? '0' : '1'}" aria-pressed="${pilaresOn()}" style="margin-top:12px">${pilaresOn() ? 'Tirar do meu app' : 'Colocar no meu app'}</button>` : '';
      const linhas = gente.map(u => { const on = porPessoa(u, f);
        return linha(u, `<button class="btn sm ${on ? '' : 'ghost'}" data-act="${f.legado ? 'ctAcesso' : 'ctLib'}" data-k="${f.k}" data-id="${e(u.id)}" data-v="${on ? '0' : '1'}" aria-pressed="${on}">${on ? 'Liberado' : 'Bloqueado'}</button>`); }).join('');
      return `<div class="card libc"><b>${e(f.nome)}</b><p class="mut sm" style="margin:6px 0 10px">${e(f.desc)}</p>${bolhas}${eu}
        ${conhece ? `<details class="hist-d" data-lib="${f.k}" ${libAberta.has(f.k) ? 'open' : ''}><summary>Por pessoa (${gente.length})</summary>${linhas || '<p class="mut sm">Ninguém se cadastrou ainda.</p>'}</details>` : ''}</div>`;
    };
    const quem = !novoServidor ? '' : `<div class="card libc"><b>Usuários testes</b><p class="mut sm" style="margin:6px 0 0">Não pagam: ficam com o app liberado e testam o que você marcar com o fantasminha.</p>
      <details class="hist-d" data-lib="_teste" ${libAberta.has('_teste') ? 'open' : ''}><summary>Escolher quem testa (${testes})</summary>${gente.map(u => linha(u, `<button class="btn sm ${u.testador ? '' : 'ghost'}" data-act="ctLib" data-k="_teste" data-id="${e(u.id)}" data-v="${u.testador ? '0' : '1'}" aria-pressed="${!!u.testador}">${u.testador ? 'Testa' : 'Marcar'}</button>`)).join('') || '<p class="mut sm">Ninguém se cadastrou ainda.</p>'}</details></div>`;
    return topo(T, { voltar: true }) + aviso()
      + `<p class="mut sm">Aqui você decide quem vê cada novidade.</p>`
      + (novoServidor ? '' : '<div class="card"><b>Falta atualizar o servidor.</b><p class="mut sm" style="margin:6px 0 0">Enquanto isso, os usuários testes e o que é novo ficam só pra você.</p></div>')
      + quem + RECURSOS.map(cartao).join('');
  }
  function cartaoInformou(u) {
    const dias = u.provisorio ? Math.round((parse(u.provisorio) - parse(today())) / 86400000) : -1;
    const prazo = !u.provisorio ? 'sem acesso até você confirmar' : dias < 0 ? '<b>prazo acabou, sem acesso</b>' : dias === 0 ? '<b>último dia de acesso</b>' : `liberado por mais ${plural(dias, 'dia', 'dias')}`;
    return `<div class="card usu"><div class="row">${numDe(u)}<b class="sp usu-email">${e(u.email)}</b><span class="usu-valor">${reaisDe(u.valor)}</span></div>
      <div class="sm">Quem pagou: <b>${e(u.pagador)}</b></div><div class="xs mut">Informou em ${diaBr(u.informou)} · ${prazo}${linkFalar(u, `Oi! Sobre o pagamento que você informou no Melhor de Si em ${diaBr(u.informou)}: pode me mandar o comprovante?`)}</div>
      <div class="row" style="margin-top:10px"><button class="btn sm sp" data-act="ctConfirmar" data-id="${e(u.id)}">Confirmar +1 mês</button><button class="btn sm ghost" data-act="ctNegar" data-id="${e(u.id)}">Não achei</button></div></div>`;
  }
  function formPix() {
    const p = pixAdmin;
    return `<div class="lbl">Seu Pix (pra receber)</div><form class="card" id="fPix" onsubmit="return false">
      <label class="f" style="margin-top:0">Chave Pix (use a aleatória)</label><input name="pix" maxlength="77" autocomplete="off" autocapitalize="off" value="${e(p.pix)}">
      <label class="f">Seu nome, como no banco</label><input name="nome" maxlength="25" value="${e(p.nome)}">
      <label class="f">Cidade</label><input name="cidade" maxlength="15" value="${e(p.cidade || 'Sao Paulo')}">
      <label class="f">Mensalidade (R$)</label><input name="preco" inputmode="decimal" value="${e(p.preco)}">
      <button type="button" class="btn full" data-act="ctPixSalvar" style="margin-top:12px">Salvar Pix</button></form>`;
  }
  const maisUmMes = d => { const base = parse(d && d >= today() ? d : today()), dia = base.getDate(); const n = new Date(base.getFullYear(), base.getMonth() + 1, 1); n.setDate(Math.min(dia, new Date(n.getFullYear(), n.getMonth() + 1, 0).getDate())); return `${n.getFullYear()}-${pad(n.getMonth() + 1)}-${pad(n.getDate())}`; };

  /* ---------- perfil ---------- */
  let vendo = false;
  function blocoPerfil() {
    const c = ler(); if (!c) return '';
    return `<div class="card chave"><div class="xs mut">Sua chave de proteção · ${c.dona ? 'desenvolvedora' : e(c.email)}</div>
      <div class="row"><b class="sp">${vendo ? e(c.senha) : '••••••••'}</b><button type="button" class="btn sm ghost" data-act="ctOlho" aria-label="Mostrar ou esconder">${vendo ? '🙈' : '👁'}</button></div>
      <div class="row" style="margin-top:10px"><button type="button" class="btn sm ghost sp" data-act="ctTrocar">Trocar senha</button><button type="button" class="btn sm ghost" data-act="ctSair">Sair</button><button type="button" class="btn sm ghost" data-act="ctApagar">Apagar conta</button></div></div>`;
  }

  /* ---------- toques ---------- */
  async function fazer(f) {
    if (ocupada) return; ocupada = true; erro = '';
    try { await f(); } catch (err) { erro = MSG[err] || 'Não deu certo. Tenta de novo.'; if (typeof err !== 'string') console.error(err); }
    ocupada = false; render();
  }
  function lerForm() {
    const f = $('#fConta'), v = k => f[k] ? f[k].value : '';
    return { email: (ultimoEmail = v('email').trim().toLowerCase()), senha: v('senha'), senha2: v('senha2') };
  }
  let toques = 0;
  const novoSal = () => b64(crypto.getRandomValues(new Uint8Array(16)));
  async function entrar(email, senha) {
    const { sal } = await api('sal', { email }), k = await derivar(senha, sal);
    const j = await api('entrar', { email, prova: k.prova });
    localStorage.removeItem(LS); localStorage.removeItem(REL_LS); DB = carregar();
    guardar({ email, senha, chave: k.chave, ficha: j.ficha, ...doPlano(j), versao: 0, dona: email === DONA });
    if (j.ativa) { try { await puxar(); } catch (err) { localStorage.removeItem(CONTA_LS); throw err; } }
    tela = 'oi'; location.hash = '#/inicio';
  }
  // pop-up da primeira vez: a senha que passa a valer no lugar da chave comprida
  const popSenha = tem => folha(`<h2>${tem ? 'Criar uma senha nova?' : 'Escolha a sua senha'}</h2>
    <p class="sm mut">${tem ? 'Você já tem uma senha. Com uma nova, os dados guardados com a antiga não abrem mais.' : 'É com ela que você entra se reinstalar. Ela também abre Usuários e Pedidos.'} Mínimo de 10 caracteres. <b>Anote.</b></p>
    <form id="fDonaSenha" onsubmit="return false"><label class="f">Senha</label><input name="s1" type="password" autocomplete="new-password"><label class="f">Repita a senha</label><input name="s2" type="password" autocomplete="new-password"></form>
    <button class="btn full" data-act="ctDonaCriar" style="margin-top:14px">${tem ? 'Trocar e entrar' : 'Salvar e entrar'}</button>`);
  const acoes = {
    ctSegredo: () => { // 7 toques no ícone: sem conta, entrada da desenvolvedora; com conta, tela Usuários
      if (++toques < 7) return;
      toques = 0;
      if (ler()) location.hash = '#/usuarios'; else { tela = 'dona'; erro = ''; render(); }
    },
    ctDona: () => {
      const v = $('#fDona').s.value; if (!v.trim()) return;
      if (CHAVE_DEV.test(v.trim())) return fazer(async () => { const chave = v.trim().toLowerCase(), j = await api('dona', { chave }); chaveDev = chave; popSenha(j.tem); });
      return fazer(async () => { try { await entrar(DONA, v); } catch (err) { throw err === 'senha' ? 'dona' : err; } });
    },
    ctDonaCriar: () => {
      const f = $('#fDonaSenha'), s = f.s1.value;
      if (s.length < 10) return toast('A senha precisa de 10 caracteres ou mais');
      if (CHAVE_DEV.test(s.trim())) return toast('Escolha uma senha sua, diferente da chave');
      if (s !== f.s2.value) return toast('As senhas estão diferentes');
      return fazer(async () => {
        try {
          const sal = novoSal(), k = await derivar(s, sal);
          const j = await api('dona', { chave: chaveDev, sal, prova: k.prova });
          chaveDev = ''; localStorage.removeItem('msw_admin'); localStorage.removeItem(LS); localStorage.removeItem(REL_LS); DB = carregar();
          guardar({ email: DONA, senha: s, chave: k.chave, ficha: j.ficha, pagoAte: j.pagoAte, versao: j.versao, dona: true });
          fecharTudo(); manutencao(); semearFrases(); tela = 'oi'; location.hash = '#/inicio';
        } catch (err) { toast(MSG[err] || 'Não deu certo. Tenta de novo.'); throw err; }
      });
    },
    ctNova: () => { tela = 'contrato'; erro = ''; render(); },
    ctJa: () => { tela = 'entrar'; erro = ''; render(); },
    ctVoltar: () => { tela = 'oi'; erro = ''; render(); },
    ctRecusar: () => { tela = 'recusou'; render(); },
    ctAceitar: () => { if (!$('#aceito').checked) { erro = 'Marque o quadradinho pra continuar.'; return render(); } tela = 'nova'; erro = ''; render(); },
    ctCriar: () => {
      const v = lerForm();
      if (!/^\S+@\S+\.\S+$/.test(v.email)) return toast('Confere o e-mail');
      if (v.senha.length < 8) return toast('A senha precisa de 8 caracteres ou mais');
      if (v.senha !== v.senha2) return toast('As senhas estão diferentes');
      return fazer(async () => {
        const sal = novoSal(), k = await derivar(v.senha, sal);
        const j = await api('criar', { email: v.email, sal, prova: k.prova, aceite: CONTRATO_V, contrato: contratoTexto() });
        localStorage.removeItem(LS); localStorage.removeItem(REL_LS); DB = carregar();
        guardar({ email: v.email, senha: v.senha, chave: k.chave, ficha: j.ficha, ...doPlano(j), versao: j.versao });
        manutencao(); semearFrases(); location.hash = '#/inicio';
      });
    },
    ctEntrar: () => {
      const v = lerForm();
      return fazer(() => entrar(v.email, v.senha));
    },
    ctAtualizar: () => sync().then(() => { if (bloqueada()) toast('Ainda não foi confirmado'); else render(); }),
    ctSair: () => {
      if (DB.outbox.length && !confirm('Tem coisa que ainda não foi salva. Sair mesmo assim?')) return;
      if (!confirm('Sair desta conta neste celular? Você vai precisar da senha pra voltar.')) return;
      sairDaqui(); location.hash = '#/inicio'; render();
    },
    ctApagar: () => {
      if (!confirm('Apagar sua conta e todos os seus dados? Não tem volta.')) return;
      return fazer(async () => { await api('sair', eu()); sairDaqui(); location.hash = '#/inicio'; });
    },
    ctOlho: () => { vendo = !vendo; render(); },
    ctTrocar: () => {
      const min = ler().dona ? 10 : 8, nova = prompt(`Nova senha (mínimo ${min} caracteres):`); if (nova === null) return;
      if (nova.length < min) return toast(`A senha precisa de ${min} caracteres ou mais`);
      if (ler().dona && CHAVE_DEV.test(nova.trim())) return toast('Escolha uma senha sua, diferente da chave');
      return fazer(async () => {
        await sync();
        const c = ler(), sal = novoSal(), k = await derivar(nova, sal);
        const j = await api('trocar', { ...eu(), versao: c.versao, sal, prova: k.prova, blob: await fechar({ t: DB.t, fotos: await fotos() }, k.chave) });
        guardar({ ...c, senha: nova, chave: k.chave, ficha: j.ficha, versao: j.versao });
        toast('Senha trocada');
      });
    },
    ctPixCopiar: () => ACT.copiar({ v: pixCodigo(ler().plano) }),
    ctInformar: () => {
      const nome = $('#pagador').value.trim();
      if (!nome) return toast('Escreve o nome de quem pagou');
      if ($('#pagSenha').value !== ler().senha) return toast('Senha não bate.');
      return fazer(async () => {
        try {
          const j = await api('informar', { ...eu(), pagador: nome });
          guardar({ ...ler(), ...doPlano(j) }); render();
          popInformado(j.plano.provisorio && j.ativa ? j.plano.provisorio : '');
          sync();
        } catch (err) { toast(MSG[err] || 'Não deu certo. Tenta de novo.'); throw err; }
      });
    },
    ctAba: d => { abaUsu = d.v; render(); },
    ctConfirmar: d => {
      const u = admin.find(x => x.id === d.id); if (!confirm(`#${u.num} ${u.email}: achou ${reaisDe(u.valor)} de ${u.pagador} no extrato? Libera mais 1 mês.`)) return;
      return fazer(async () => { await api('confirmar', { chave: chaveAdmin(), id: d.id }); admin = null; });
    },
    ctNegar: d => {
      const u = admin.find(x => x.id === d.id); if (!confirm(`${u.email}: não achou o pagamento? O acesso provisório acaba agora.`)) return;
      return fazer(async () => { await api('negar', { chave: chaveAdmin(), id: d.id }); admin = null; });
    },
    ctPixSalvar: () => {
      const f = $('#fPix'), v = n => f.elements[n].value.trim();
      return fazer(async () => {
        try { await api('pix', { chave: chaveAdmin(), pix: v('pix'), nome: v('nome'), cidade: v('cidade'), preco: v('preco').replace(',', '.') }); admin = null; toast('Pix salvo'); }
        catch (err) { toast(MSG[err] || 'Não deu certo. Tenta de novo.'); throw err; }
      });
    },
    ctChave: () => { const v = $('#fAdmin').chave.value.trim(); if (!v) return; localStorage.setItem('msw_admin', v); erro = ''; admin = null; render(); },
    ctMes: d => { const u = admin.find(x => x.id === d.id), ate = maisUmMes(u.pagoAte); if (!confirm(`${u.email}: liberar até ${ate.split('-').reverse().join('/')}?`)) return; return fazer(async () => { await api('pago', { registrar: true, chave: chaveAdmin(), id: d.id, pagoAte: ate }); admin = null; await sync(); }); },
    ctCortar: d => { if (!confirm('Bloquear essa conta agora?')) return; return fazer(async () => { await api('pago', { chave: chaveAdmin(), id: d.id, pagoAte: addDays(today(), -1) }); admin = null; await sync(); }); },
    ctAcesso: d => fazer(async () => { await api('acesso', { chave: chaveAdmin(), id: d.id, campo: 'caveira', valor: d.v === '1' }); admin = null; await sync(); }),
    ctPilares: d => { setCfg('pilares_on', d.v === '1' ? 'TRUE' : 'FALSE'); render(); },
    ctLib: d => fazer(async () => { await api('liberar', { chave: chaveAdmin(), id: d.id, campo: d.k, valor: d.v === '1' }); admin = null; await sync(); }),
    ctTipo: d => {
      const f = RECURSOS.find(x => x.k === d.k), antes = nivelDe(f);
      if (antes === d.v) return;
      if (d.v === 'todos' && !confirm(`Liberar "${f.nome}" pra todo mundo que usa o app?`)) return;
      if (antes === 'todos' && !confirm(`Tirar "${f.nome}" de todo mundo?`)) return;
      return fazer(async () => { await api('liberar', { chave: chaveAdmin(), id: 'todos', campo: d.k, nivel: d.v, valor: d.v === 'todos' }); admin = null; await sync(); });
    },
    ctImportar: () => receber($('#cImp').value),
    ctImpIr: () => trazer(),
    ctImpSubir: () => subir(),
    ctImpFechar: () => { if (trazendo) return; imp = pendente = null; const el = $('.imp'); if (el) el.remove(); render(); },
    ctZerar: d => apagarContas([d.id]),
    ctMarcar: d => { marcadas.has(d.id) ? marcadas.delete(d.id) : marcadas.add(d.id); render(); },
    ctParadas: () => { admin.filter(u => u.faxina).forEach(u => marcadas.add(u.id)); render(); },
    ctLote: () => apagarContas([...marcadas])
  };

  /* ---------- trazer do app antigo (planilha própria) ---------- */
  const TETO_FOTOS = 5e6; // o servidor recusa contas grandes demais
  function lerChaveAntiga(txt) {
    const t = txt.trim(), h = t.indexOf('#'), p = new URLSearchParams(h >= 0 ? t.slice(h + 1) : t.slice(t.indexOf('?') + 1));
    const u = p.get('u') || '', k = p.get('k') || '';
    return /^https:\/\/script\.google(usercontent)?\.com\//.test(u) && k ? { u, k } : null;
  }
  const blocoImportar = () => `<div class="card"><b>Trazer do app antigo</b><p class="sm mut">No app antigo, abra ☰ › Backup e toque em <b>Mandar pro app novo</b>. Se não abrir, use ☰ › Widgets › <b>Copiar chave</b> e cole aqui. A chave não fica guardada.</p>
    <input id="cImp" placeholder="Cole a chave do app antigo" autocomplete="off"><button class="btn full" data-act="ctImportar" style="margin-top:12px">Trazer meus dados</button></div>`;

  // a chave vem do botão do app antigo (link) ou colada; fica só na memória
  let pendente = null, imp = null, trazendo = false, resumo = '';
  function receber(txt) {
    const c = lerChaveAntiga(txt || '');
    if (!c) return toast('Essa chave não vale. Copie de novo no app antigo.');
    pendente = c;
    if (!ler()) return toast('Entre na sua conta que eu trago os dados em seguida.');
    retomar();
  }
  function retomar() {
    if (!pendente || !ler() || bloqueada() || trazendo) return;
    imp = pendente; pendente = null;
    telaDados();
    mostrar(0, 'Trazer os dados do app antigo pra esta conta?<br>O que for repetido é substituído.', [['ctImpIr', 'Trazer meus dados'], ['ctImpFechar', 'Agora não']], 'perguntar');
  }
  function telaDados(titulo = 'Seus dados') {
    let el = $('.imp');
    if (!el) {
      el = document.createElement('div'); el.className = 'imp';
      el.innerHTML = `<div class="imp-caixa"><svg class="imp-eng" viewBox="-50 -50 100 100" fill="none" stroke="currentColor"><circle r="34" stroke-width="14" stroke-dasharray="13.35 13.35"/><circle r="24" stroke-width="12"/></svg>
        <h2 class="disp"></h2><div class="imp-barra"><i></i></div><p class="imp-txt"></p><div class="imp-botoes"></div></div>`;
      document.body.appendChild(el);
    }
    el.querySelector('.disp').textContent = titulo;
  }
  function mostrar(pct, texto, botoes = [], estado = '') {
    const el = $('.imp'); if (!el) return;
    el.dataset.estado = estado;
    el.querySelector('.imp-barra i').style.width = pct + '%';
    el.querySelector('.imp-txt').innerHTML = texto;
    el.querySelector('.imp-botoes').innerHTML = botoes.map(([a, r], i) => `<button class="btn full${i ? ' ghost' : ''}" data-act="${a}">${r}</button>`).join('');
  }
  async function pedirAntigo(url, opcoes, ms) {
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), ms);
    try {
      const r = await fetch(url, { ...opcoes, signal: ctl.signal }), txt = await r.text();
      try { return JSON.parse(txt); } catch (err) { throw { codigo: 'pagina ' + r.status }; }
    } catch (err) { if (err.codigo) throw err; throw { codigo: ctl.signal.aborted ? 'tempo' : 'rede' }; }
    finally { clearTimeout(t); }
  }
  const MOTIVO_ANTIGO = { rede: 'Não consegui falar com o app antigo. Confira a internet.', tempo: 'O app antigo demorou demais pra responder.', chave: 'A chave não bate com a do app antigo.', vazio: 'O app antigo respondeu sem dados.',
    leitura: 'O celular não deixou ler esse arquivo. Baixe ele pro celular e escolha em Downloads.', grande: 'Esse arquivo é grande demais.', arquivo: 'Esse arquivo não é um backup do app.' };
  const NOMES = [['Habitos', 'hábitos'], ['Habitos_Registro', 'marcações de hábito'], ['Projetos', 'projetos'], ['Fin_Lancamentos', 'lançamentos'], ['Treinos', 'treinos'], ['Frases', 'frases']];
  async function trazer() {
    const c = imp; if (!c || trazendo) return; trazendo = true;
    let pct = 10;
    try {
      mostrar(pct, 'Falando com o app antigo…');
      const j = await pedirAntigo(c.u, { method: 'POST', body: JSON.stringify({ k: c.k, disp: 'importar', ops: [] }) }, 90000);
      if (!j.ok) throw { codigo: j.erro || 'recusado' };
      if (!j.dados) throw { codigo: 'vazio' };
      mostrar(pct = 35, 'Guardando no celular…');
      const { n, refs, cont } = guardarLinhas(j.dados); // já fica guardado, mesmo que o app feche no meio das fotos
      let tam = 0, fora = 0, i = 0;
      const cache = temCache() ? await caches.open(IMGC) : null;
      for (const ref of refs) {
        mostrar(pct = 40 + Math.round(40 * i / refs.size), `Trazendo fotos: ${++i} de ${refs.size}…`);
        try {
          const f = await pedirAntigo(c.u + '?acao=img&k=' + encodeURIComponent(c.k) + '&id=' + encodeURIComponent(ref.slice(6)), {}, 30000);
          if (!cache || !f.ok || !f.data || tam + f.data.length > TETO_FOTOS) { fora++; continue; }
          await cache.put(imgKey(ref), new Response(await (await fetch(f.data)).blob())); tam += f.data.length;
        } catch (err) { fora++; }
      }
      setCfg('importado', today()); manutencao(); aplicarTema(); render();
      resumo = contar(n, cont, fora);
      await subir();
    } catch (err) {
      const codigo = err.codigo || String(err.message || err);
      mostrar(pct, `${MOTIVO_ANTIGO[codigo] || 'Travou nesta etapa.'}<br><span class="xs mut">código: ${e(codigo)}</span>`, [['ctImpIr', 'Tentar de novo'], ['ctImpFechar', 'Fechar']], 'erro');
    } finally { trazendo = false; }
  }
  function guardarLinhas(dados) {
    let n = 0; const refs = new Set(), cont = {};
    for (const t of Object.keys(KEYS)) (dados[t] || []).forEach(row => {
      aplicaLocal({ t, k: keyOf(t, row), row, del: false }); n++; cont[t] = (cont[t] || 0) + 1;
      fila(t, row, false); // fica na fila até subir, pra não sumir se o servidor mudar antes
      Object.values(row).forEach(v => { if (typeof v === 'string' && v.startsWith('drive:')) refs.add(v); });
    });
    salvar();
    return { n, refs, cont };
  }
  function contar(n, cont, fora) {
    const partes = NOMES.filter(([t]) => cont[t]).map(([t, nome]) => `${cont[t]} ${nome}`);
    return `${n} registros${partes.length ? ': ' + partes.join(', ') : ''}.${fora ? `<br>Fotos que ficaram de fora: ${fora}.` : ''}`;
  }
  const respiro = () => new Promise(ok => setTimeout(ok, 400)); // deixa a tela desenhar cada etapa
  function lendoArquivo() { if (!ler() || trazendo) return; telaDados(); mostrar(10, 'Lendo o arquivo…'); }
  // arquivo de backup (.json): mesma tela da importação, com engrenagem, progresso e motivo do erro
  async function restaurar(texto) {
    if (trazendo) return;
    if (!ler() || bloqueada()) { const el = $('.imp'); if (el) el.remove(); return toast('Entre na sua conta e escolha o arquivo de novo.'); }
    trazendo = true; imp = null; telaDados();
    let pct = 20;
    try {
      mostrar(pct, 'Lendo o arquivo…');
      await respiro();
      if (texto.startsWith('erro:')) throw { codigo: texto.slice(5) };
      let j; try { j = JSON.parse(texto.replace(/^\uFEFF/, '')); } catch (err) { throw { codigo: 'arquivo' }; }
      const dados = (j && j.dados) || j || {};
      if (!Object.keys(KEYS).some(t => Array.isArray(dados[t]) && dados[t].length)) throw { codigo: 'arquivo' };
      mostrar(pct = 50, 'Instalando o backup…');
      await respiro();
      const { n, refs, cont } = guardarLinhas(dados);
      const cache = temCache() ? await caches.open(IMGC) : null;
      let fora = 0;
      for (const ref of refs) if (!cache || !await cache.match(imgKey(ref))) fora++;
      manutencao(); aplicarTema(); render();
      resumo = contar(n, cont, fora);
      await subir();
    } catch (err) {
      const codigo = err.codigo || String(err.message || err);
      mostrar(pct, `${MOTIVO_ANTIGO[codigo] || 'Travou nesta etapa.'}<br><span class="xs mut">código: ${e(codigo)}</span>`, [['ctImpFechar', 'Fechar']], 'erro');
    } finally { trazendo = false; }
  }

  // só diz "pronto" depois que a cópia chega no servidor
  async function subir() {
    mostrar(85, 'Salvando uma cópia no servidor…');
    DB.meta.erro = '';
    for (let i = 0; i < 60 && DB.outbox.length && !DB.meta.erro; i++) { await sync(); if (DB.outbox.length && !DB.meta.erro) await new Promise(ok => setTimeout(ok, 1000)); }
    if (DB.outbox.length || DB.meta.erro) {
      const codigo = DB.meta.erro || (navigator.onLine ? 'espera' : 'rede');
      mostrar(85, `Os dados chegaram neste celular, mas ainda não subiram pro servidor.<br>${MSG[codigo] || ''}<br><span class="xs mut">código: ${e(codigo)}</span>`, [['ctImpSubir', 'Tentar subir de novo'], ['ctImpFechar', 'Fechar']], 'erro');
    } else { imp = null; mostrar(100, `Pronto! Vieram ${resumo}`, [['ctImpFechar', 'Concluir']], 'ok'); }
  }

  return {
    blocoImportar, receber, retomar, restaurar, lendoArquivo,
    liberada: () => !!ler() && !bloqueada(),
    // o que o Android precisa pra atualizar os widgets com o app fechado
    paraNativo: () => { const c = ler(); return { url: CONTAS_URL, email: c.email, ficha: c.ficha, chave: c.chave, versao: c.versao }; },
    ativo: () => !!CONTAS_URL,
    conferir: () => (ler() || {}).conferir || 0,
    // a desenvolvedora pode bloquear o Modo caveira por usuário na aba Acesso; sem conta vinculada (CONTAS_URL vazio) ninguém é bloqueado
    temCaveira: () => !CONTAS_URL || (ler() || {}).caveira !== false,
    // engrenagem animada do app nativo: usada pelo lado Java ao procurar/baixar uma atualização
    mostrarAtualizacao: (pct, texto, estado) => { telaDados('Atualização do app'); mostrar(pct, texto, [], estado || ''); },
    fecharAtualizacao: () => { const el = $('.imp'); if (el) el.remove(); },
    // entrou em Usuários de novo: busca quem informou pagamento desde a última vez
    recarregarUsuarios: () => { erro = ''; if (admin) carregarUsuarios(); },
    ehDev: () => !CONTAS_URL || !!chaveAdmin(),
    // recurso em teste: a desenvolvedora sempre vê; os outros só se ela liberou (pra todos ou pra essa pessoa). Servidor antigo: ninguém além dela
    libera: k => !CONTAS_URL || !!chaveAdmin() || !!((ler() || {}).libera || {})[k],
    // devolve a tela que tranca o app, ou '' se pode entrar. #/usuarios sempre abre (é pela chave)
    portao: () => !CONTAS_URL || location.hash === '#/usuarios' || location.hash === '#/liberacoes' ? '' : !ler() ? telaEntrada() : bloqueada() ? telaBloqueio() : '',
    sync, vUsuarios, vLiberacoes, vPagamento, resumoPagamento, linkSuporte, blocoPerfil, acoes, motivo: c => MSG[c] || c,
    pedirCurso, cursos, publicarMolde,
    cursoOk: (curso, ok) => mexerCurso('cursoOk', { curso, marcado: ok }),
    cursoApagar: curso => mexerCurso('cursoApagar', { curso })
  };
})();
