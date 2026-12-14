/* Notificações de água e refeição, manuais de widget, conexão retrátil e fundo legível.
   agua_cfg e ref_avisar ficam na aba Config; o app Android lê os dois. */
const AGUA_FREQ = [[0, 'Auto'], [30, '30 min'], [60, '1h'], [90, '1h30'], [120, '2h'], [180, '3h']];
const temMetaAgua = () => num(pf('meta_agua_l')) > 0;
const aguaCfg = () => Object.assign({ avisar: temMetaAgua(), de: '07:00', ate: '22:00', cada: 0 }, lerJson(cfg('agua_cfg'), {}));
const hmMin = h => +String(h).slice(0, 2) * 60 + +String(h).slice(3, 5);
const minTxt = m => m < 60 ? m + ' min' : Math.floor(m / 60) + 'h' + (m % 60 ? String(m % 60).padStart(2, '0') : '');
// automática: espalha os copos de 250 ml entre o começo e o fim, de 5 em 5 min e nunca menos de 30
function aguaCada(c) {
  if (+c.cada) return +c.cada;
  const copos = Math.ceil((num(pf('meta_agua_l')) || 3) / 0.25);
  return Math.max(30, Math.floor((hmMin(c.ate) - hmMin(c.de)) / copos / 5) * 5);
}
function blocoAgua() {
  const c = aguaCfg(), ok = hmMin(c.ate) > hmMin(c.de), meta = (num(pf('meta_agua_l')) || 3).toLocaleString('pt-BR');
  return `<div class="avisa">
    <label class="row" style="justify-content:space-between"><span>🔔 Horário da notificação</span><input type="checkbox" ${c.avisar ? 'checked' : ''} data-on="aguaCfg" data-f="avisar"></label>
    ${c.avisar ? `<div class="grid3">
      <div><label class="f">Das</label><input type="time" value="${e(c.de)}" data-on="aguaCfg" data-f="de"></div>
      <div><label class="f">Até</label><input type="time" value="${e(c.ate)}" data-on="aguaCfg" data-f="ate"></div>
      <div><label class="f">Frequência</label><select data-on="aguaCfg" data-f="cada">${AGUA_FREQ.map(([v, n]) => `<option value="${v}" ${+c.cada === v ? 'selected' : ''}>${n}</option>`).join('')}</select></div></div>
    ${ok ? `<p class="resumo">Notificações a cada <b>${minTxt(aguaCada(c))}</b></p>
    <p class="xs mut">${+c.cada ? 'Você escolheu a frequência.' : `Calculado pra sua meta de ${meta} L (vem do Perfil).`} Para quando bater a meta.</p>`
        : '<p class="xs neg">O horário "Até" precisa ser depois do "Das".</p>'}` : ''}</div>`;
}
const refAvisar = () => cfg('ref_avisar') === '' || B(cfg('ref_avisar'));
const blocoRefeicoes = () => `<label class="card row" style="justify-content:space-between"><span>🔔 Notificar no horário de cada refeição</span><input type="checkbox" ${refAvisar() ? 'checked' : ''} data-on="refAvisar"></label>`;

/* ---------- horários da notificação: 1, 2, 3 ou quantos quiser ---------- */
const horasDe = v => String(v || '').split(',').map(s => s.trim()).filter(s => /^\d{1,2}:\d\d/.test(s)).map(s => s.slice(0, s.indexOf(':') + 3).padStart(5, '0'));
const horasTxt = v => { const l = horasDe(v); return l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' e ' + l[l.length - 1]; };
const MAX_HORAS = 12;
const caixasHora = (n, l) => [...Array(n)].map((_, i) => `<label class="f">Horário da notificação${n > 1 ? ' ' + (i + 1) : ''}</label><input type="time" data-hr value="${e(l[i] || '')}" data-on="hora">`).join('');
function campoHorarios(valor) {
  const l = horasDe(valor), n = l.length, outro = n > 3;
  const chip = (v, t, on) => `<button type="button" class="chip ${on ? 'on' : ''}" data-act="hrsQtd" data-v="${v}">${t}</button>`;
  return `<div class="hrs"><label class="f">Notificações por dia</label><input type="hidden" name="lembrete" value="${e(l.join(','))}">
    <div class="chips">${chip(0, 'Nenhuma', !n)}${chip(1, '1', n === 1)}${chip(2, '2', n === 2)}${chip(3, '3', n === 3)}${chip('x', 'Personalizar', outro)}</div>
    <div class="hrs-n" style="${outro ? '' : 'display:none'}"><label class="f">Quantas por dia? (até ${MAX_HORAS})</label><input type="number" inputmode="numeric" min="1" max="${MAX_HORAS}" value="${outro ? n : 4}" data-on="hrsN"></div>
    <div class="hrs-lista">${caixasHora(n, l)}</div></div>`;
}
const horasDaCaixa = box => [...box.querySelectorAll('[data-hr]')].map(x => x.value);
const guardaHoras = box => { box.querySelector('[name=lembrete]').value = [...new Set(horasDaCaixa(box).filter(Boolean))].sort().join(','); };
function montaHoras(box, n) {
  const antes = horasDaCaixa(box);
  box.querySelector('.hrs-lista').innerHTML = caixasHora(n, antes);
  guardaHoras(box);
}
// na tela do projeto: resumo com botão pra mudar
const linhaHorarios = p => `<div class="row" style="margin-top:14px"><div class="sp"><span>🔔 Notificações</span><div class="xs mut">${horasDe(p.lembrete).length ? e(horasTxt(p.lembrete)) : 'Nenhuma'}</div></div><button class="btn sm ghost" data-act="hrsAbrir" data-id="${e(p.id)}">Mudar</button></div>`;

const LEMBRETE_ON = {
  hora: (d, el) => guardaHoras(el.closest('.hrs')),
  hrsN: (d, el) => { const n = Math.max(1, Math.min(MAX_HORAS, Math.round(num(el.value)) || 1)); el.value = n; montaHoras(el.closest('.hrs'), n); },
  aguaCfg: (d, el) => {
    const c = aguaCfg();
    c[d.f] = el.type === 'checkbox' ? el.checked : d.f === 'cada' ? +el.value : (el.value || c[d.f]);
    setCfg('agua_cfg', JSON.stringify(c)); render();
  },
  refAvisar: (d, el) => { setCfg('ref_avisar', el.checked ? '1' : '0'); render(); }
};

/* ---------- manuais ---------- */
const naConta = () => typeof CONTAS !== 'undefined' && CONTAS.ativo();
const svgFolha = () => svgP('M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h7');
const botaoManual = (qual, texto) => `<button type="button" class="manual" data-act="manual" data-v="${qual}"><span class="bola">${svgFolha()}</span><span>${texto}</span></button>`;
const XIAOMI = 'No Xiaomi: nos ajustes do Android, abra Apps › o app do Melhor de Si › Outras permissões e permita "Atalhos na tela inicial".';
function passosManual(qual) {
  if (naConta()) return qual === 'configurar' ? [
    ['Escolha o que aparece', 'Nesta tela, embaixo de cada demonstração, escolha o hábito, a meta, o dinheiro guardado ou o evento daquele widget.'],
    ['Temas das frases', 'Em "Frase do dia", marque um tema, vários ou deixe em Todos. Vale na hora.'],
    ['Ponha na tela', 'Toque em "Pôr widgets na tela inicial", toque no widget que quiser e confirme em "Adicionar".'],
    ['Tamanho e lugar', 'Segure o widget na tela inicial: arraste pra mudar de lugar ou puxe as bordas pra mudar o tamanho.'],
    ['Se não aparecer', 'Segure um espaço vazio da tela inicial › Widgets › Melhor de Si e arraste o widget. ' + XIAOMI]] : [];
  return qual === 'configurar' ? [
    ['Instale e conecte', 'Siga o manual "Como colocar o widget", em Configurações › Conexão com a planilha.'],
    ['Escolha o que aparece', 'Nesta tela, embaixo de cada demonstração, escolha o hábito, a meta, o dinheiro guardado ou o evento daquele widget.'],
    ['Temas das frases', 'Em "Frase do dia", marque um tema, vários ou deixe em Todos. Vale na hora.'],
    ['Atualização', 'O app de widgets atualiza sozinho com a tela ligada. Se quiser na hora, abra o app e toque em "Atualizar dados agora".'],
    ['Notificações', 'No app de widgets, toque em "Ativar pop-ups" e permita. No Xiaomi, ligue também "Notificações flutuantes", "Início automático" e a bateria "Sem restrições".'],
    ['Tamanho e lugar', 'Segure o widget na tela inicial: arraste pra mudar de lugar ou puxe as bordas pra mudar o tamanho.']] : [
    ['Conecte a planilha', 'Aqui em Conexão com a planilha, preencha o endereço e a chave e toque em "Salvar e sincronizar". Espere aparecer a última sincronização.'],
    ['Baixe o app', 'Vá em Configurações › Widgets e toque em "Baixar app".'],
    ['Instale', 'Abra o arquivo baixado e toque em "Instalar". Se o celular pedir, ligue "Permitir desta fonte" e volte.'],
    ['Conecte o app', 'Em Widgets, toque em "Conectar". Se não abrir, toque em "Copiar chave", abra o app de widgets e cole.'],
    ['Ponha na tela', 'No app de widgets, em "Pôr na tela inicial", toque no widget que quiser e confirme em "Adicionar".'],
    ['Se não aparecer', 'Segure um espaço vazio da tela inicial › Widgets › Melhor de Si e arraste o widget. ' + XIAOMI]];
}
const LEMBRETE_ACT = {
  hrsQtd: (d, el) => {
    const box = el.closest('.hrs'), outro = d.v === 'x';
    box.querySelectorAll('.chips .chip').forEach(b => b.classList.toggle('on', b === el));
    box.querySelector('.hrs-n').style.display = outro ? '' : 'none';
    montaHoras(box, outro ? Math.max(1, Math.min(MAX_HORAS, Math.round(num(box.querySelector('.hrs-n input').value)) || 4)) : +d.v);
  },
  hrsAbrir: d => {
    const p = T('Projetos').find(x => x.id === d.id); if (!p) return;
    folha(`<h2>Notificações</h2><form onsubmit="return false">${campoHorarios(p.lembrete)}<div style="height:16px"></div><button class="btn full" data-act="hrsSalvar" data-id="${e(p.id)}">Salvar</button></form>`);
  },
  hrsSalvar: d => { const p = T('Projetos').find(x => x.id === d.id); if (!p) return; put('Projetos', Object.assign({}, p, { lembrete: formDados().lembrete || '' })); fecharTudo(); render(); toast('Notificações salvas'); },
  manual: d => folha(`<h2>${d.v === 'configurar' ? 'Como configurar widgets' : 'Como colocar o widget'}</h2>
    <ol class="passos">${passosManual(d.v).map(([t, x]) => `<li><b>${t}</b><span>${x}</span></li>`).join('')}</ol>`)
};

/* ---------- conexão com a planilha (abre e fecha) ---------- */
function blocoConexao() {
  const c = conn(), ult = DB.meta.ultima ? new Date(DB.meta.ultima).toLocaleString('pt-BR') : 'nunca';
  const aberta = ST.conAberta === undefined ? !c.url : ST.conAberta;
  return `<details class="card dobra" ${aberta ? 'open' : ''}><summary><span class="sp"><b>Conexão com a planilha</b><small>Clique para aparecer o conteúdo</small></span><i class="seta">›</i></summary>
   <label class="f">Endereço do app da planilha</label><input id="cUrl" placeholder="https://script.google.com/macros/s/…/exec" value="${e(c.url || '')}">
   <label class="f">Chave</label><input id="cK" placeholder="a chave da aba Config" value="${e(c.k || '')}">
   <div style="height:12px"></div><button class="btn full" data-act="salvarConn">Salvar e sincronizar</button>
   <p class="xs mut" style="margin:12px 0 0">Última sincronização: ${ult}<br>Mudanças esperando internet: ${DB.outbox.length}${DB.meta.erro ? `<br><span class="neg">Erro: ${e(DB.meta.erro)}</span>` : ''}</p>
   ${botaoManual('conexao', 'Manual - passo a passo: como colocar o widget')}</details>`;
}
document.addEventListener('toggle', ev => { if (ev.target.classList && ev.target.classList.contains('dobra')) ST.conAberta = ev.target.open; }, true);

/* ---------- fundo claro ou de foto: escurece e põe um fundinho atrás do texto ---------- */
function luzHex(h) {
  if (h.length === 4) h = '#' + [1, 2, 3].map(i => h[i] + h[i]).join('');
  const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(h.slice(i, i + 2), 16) / 255; return v <= .04 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); });
  return .2126 * r + .7152 * g + .0722 * b;
}
function marcarFundo(claro, muito) {
  document.body.classList.toggle('fundo-claro', claro);
  const dim = (num(cfg('escurecer_fundo')) || 0) / 100;
  document.documentElement.style.setProperty('--dim', String(muito ? Math.max(dim, .45) : dim));
}
function fundoLegivel(v) {
  if (v === 'estrelas' || /^(#|linear|radial)/.test(v)) {
    const cores = (v === 'estrelas' ? String(cfg('cor_fundo') || '#0B0A0B') : v).match(/#([0-9a-f]{6}|[0-9a-f]{3})\b/gi) || [];
    const luz = Math.max(0, ...cores.map(luzHex));
    return marcarFundo(luz > .12, luz > .35);
  }
  marcarFundo(true, false); // foto: sempre com o fundinho
  imgUrl(v).then(u => {
    if (!u) return;
    const im = new Image(); im.crossOrigin = 'anonymous';
    im.onload = () => {
      try {
        const cv = document.createElement('canvas'); cv.width = cv.height = 16;
        const x = cv.getContext('2d'); x.drawImage(im, 0, 0, 16, 16);
        const p = x.getImageData(0, 0, 16, 16).data; let s = 0;
        for (let i = 0; i < p.length; i += 4) s += (.2126 * p[i] + .7152 * p[i + 1] + .0722 * p[i + 2]) / 255;
        marcarFundo(true, s / 256 > .45);
      } catch (err) { marcarFundo(true, true); }
    };
    im.src = u;
  });
}
