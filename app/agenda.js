/* Agenda do celular: só no app do Android, só leitura e só depois que a pessoa liga.
   Os compromissos ficam na memória deste celular. O que vai pra conta é a decisão dela, uma por nome de evento
   (agp|<chave> = {n, p, desde}; p '' é "Nenhum pilar"), e o ✓ de cada um (agf|<data>|<hora>|<chave>). */
const AG_LS = 'msw_agenda';
const agendaTem = () => !!(window.MSApp && MSApp.agenda);
const agendaOn = () => agendaTem() && localStorage.getItem(AG_LS) === '1' && MSApp.agendaLiberada();
const agChave = nome => String(hash(nome.toLowerCase().replace(/\s+/g, ' ')));
let AG = null;

// de 7 dias atrás até 14 à frente, em ordem de data
function agendaEventos() {
  if (!agendaOn()) return [];
  if (!AG || Date.now() - AG.t > 30000) {
    const l = lerJson(MSApp.agenda(7, 14), []).map(x => { const n = String(x.t || '').trim().slice(0, 80); return { n, d: x.d, h: x.h || '', k: agChave(n) }; });
    AG = { t: Date.now(), l: l.filter(x => x.n).sort((a, b) => (a.d + a.h).localeCompare(b.d + b.h)) };
  }
  return AG.l;
}
// um por nome: o próximo que vem; se só teve no passado, o mais recente
function agPorNome() {
  const hoje = today(), m = new Map();
  agendaEventos().forEach(ev => { const a = m.get(ev.k); if (!a || a.d < hoje) m.set(ev.k, ev); });
  return [...m.values()].sort((a, b) => (a.d < hoje) - (b.d < hoje) || (a.d + a.h).localeCompare(b.d + b.h));
}

const agDecisao = k => lerJson(cfg('agp|' + k), null);
// decidido: ela disse "Nenhum pilar" ou escolheu um pilar que ainda existe
const agDecidido = k => { const d = agDecisao(k); return !!d && (d.p === '' || pilarIds().includes(d.p)); };
const agPilarDe = k => agDecidido(k) ? agDecisao(k).p : '';
function agDecidir(k, nome, p) {
  const antes = agDecisao(k);
  setCfg('agp|' + k, JSON.stringify({ n: nome, p, desde: (antes && antes.desde) || today() }));
}
const agEsquecer = k => apaga('Config', { chave: 'agp|' + k });
const agFeitoChave = ev => 'agf|' + ev.d + '|' + ev.h + '|' + ev.k;
const agFeito = ev => B(cfg(agFeitoChave(ev)));
const agPendentes = () => meuCaveira() && pilaresOn() ? agPorNome().filter(ev => !agDecidido(ev.k)) : [];

// o que o pilar conta: os eventos dele desde o dia da decisão (ou já marcados)
const agendaNoPilar = p => agendaEventos().filter(ev => agPilarDe(ev.k) === p)
  .map(ev => ({ d: ev.d, feito: agFeito(ev), desde: agDecisao(ev.k).desde || today() }))
  .filter(ev => ev.d >= ev.desde || ev.feito);

function agQuando(ev) {
  const hoje = today();
  const dia = ev.d === hoje ? 'Hoje' : ev.d === addDays(hoje, 1) ? 'Amanhã' : `${DOWL[DOW[parse(ev.d).getDay()]]}, ${dm(ev.d)}`;
  return dia + (ev.h ? ' às ' + ev.h : ' · dia inteiro');
}
function agChips(ev) {
  const atual = agDecidido(ev.k) ? agDecisao(ev.k).p : null;
  return `<div class="chips">${[...pilarChips(), ['', 'Nenhum pilar']].map(([id, nome]) =>
    `<button type="button" class="chip ${atual === id ? 'on' : ''}" data-act="agPilar" data-k="${ev.k}" data-n="${e(ev.n)}" data-v="${e(id)}">${nome}</button>`).join('')}</div>`;
}
function agListas(aberto) {
  const todos = agPorNome(), pend = todos.filter(x => !agDecidido(x.k)), ja = todos.filter(x => agDecidido(x.k));
  const item = ev => `<div class="card ag-item"><b>${e(ev.n)}</b><div class="xs mut">${agQuando(ev)}</div>${agChips(ev)}</div>`;
  return (pend.map(item).join('') || '<div class="card ag-item"><div class="sm mut">Nada pendente.</div></div>')
    + (ja.length ? `<details class="ag-ja"${aberto ? ' open' : ''}><summary>Já decididos (${ja.length})</summary>${ja.map(item).join('')}</details>` : '');
}
const agBotaoPendentes = n => `<button type="button" class="btn full ag-pend" data-act="agPendentes">Pendentes: ${plural(n, 'evento sem pilar', 'eventos sem pilar')}</button>`;

// vai na aba Rotina, com os compromissos do dia escolhido
function agendaSecao(ds) {
  if (!agendaTem()) return '';
  const titulo = '<div class="lbl">Agenda do celular</div>';
  if (!agendaOn()) return `${titulo}<div class="card"><p class="sm" style="margin:0 0 10px">Veja aqui os seus compromissos. O app só lê a agenda: não cria, não muda e não apaga nada.</p>
    <button type="button" class="btn full" data-act="agLigar">Ligar agenda</button></div>`;
  const cav = !!meuCaveira() && pilaresOn(), hoje = today(), pend = agPendentes().length, lista = agendaEventos().filter(x => x.d === ds);
  const linha = ev => {
    const ok = agFeito(ev), dado = `data-d="${ev.d}" data-h="${ev.h}" data-k="${ev.k}"`;
    const tag = !cav ? '' : !agDecidido(ev.k) ? 'pendente' : pilarNomeDe(agPilarDe(ev.k)) || 'Nenhum pilar';
    return `<div class="li rli ${ok ? 'feito' : ''}"><button type="button" class="rtx" ${cav ? 'data-act="agEvento" ' + dado : ''}><b>${e(ev.h || 'dia')}</b><span><span class="rn">${e(ev.n)}</span>${tag ? `<small>${e(tag)}</small>` : ''}</span></button>
      ${ds > hoje ? '' : `<button type="button" class="ck mini ${ok ? 'on' : ''}" style="--c:${ok ? 'var(--pos)' : '#FF4F5E'}" data-act="agCheck" ${dado} aria-label="Marcar"><i>✓</i></button>`}</div>`;
  };
  return titulo + (pend ? agBotaoPendentes(pend) : cav && agPorNome().length ? '<button type="button" class="btn ghost full ag-pend" data-act="agPendentes">Ver pilar dos eventos</button>' : '')
    + (lista.length ? `<div class="card list">${lista.map(linha).join('')}</div>` : '<div class="card"><div class="sm mut">Nada na agenda nesse dia.</div></div>')
    + '<button type="button" class="ag-off" data-act="agDesligar">Desligar agenda</button>';
}

const AGENDA_ACT = {
  agLigar: () => { localStorage.setItem(AG_LS, '1'); AG = null; if (MSApp.agendaLiberada()) render(); else MSApp.agendaPedir(); },
  agDesligar: () => { localStorage.removeItem(AG_LS); AG = null; render(); toast('Agenda desligada'); },
  agPendentes: () => folha(`<h2>Pendentes</h2><p class="sm mut">Diga o pilar de cada evento. Vale pra todas as vezes que ele aparecer.</p>
    <div id="agLista">${agListas()}</div><div style="height:16px"></div><button type="button" class="btn full" data-act="pilarPronto">Pronto</button>`),
  agEvento: d => {
    const ev = agendaEventos().find(x => x.k === d.k && x.d === d.d && x.h === d.h); if (!ev) return;
    folha(`<h2>${e(ev.n)}</h2><p class="sm mut">${agQuando(ev)}</p>${agChips(ev)}<div style="height:16px"></div><button type="button" class="btn full" data-act="pilarPronto">Pronto</button>`);
  },
  agPilar: (d, el) => {
    agDecidir(d.k, d.n, d.v);
    const lista = $('#agLista');
    if (lista) lista.innerHTML = agListas(!!lista.querySelector('details[open]'));
    else el.parentElement.querySelectorAll('.chip').forEach(b => b.classList.toggle('on', b === el));
  },
  agCheck: d => { const k = agFeitoChave(d); setCfg(k, B(cfg(k)) ? '0' : '1'); render(); }
};
// resposta do Android ao pedido de permissão
window.MSAgenda = liberou => {
  AG = null;
  if (!liberou) { localStorage.removeItem(AG_LS); toast('Sem permissão. Libere a Agenda nas configurações do celular, em Apps > Melhor de Si.'); }
  render();
};
// voltou pro app: relê a agenda
document.addEventListener('visibilitychange', () => { if (!document.hidden) AG = null; });
