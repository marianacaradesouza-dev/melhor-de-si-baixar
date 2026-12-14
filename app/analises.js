/* Análises: gráfico de barras com linha, Finanças em qualquer período e o "por mês" do ano. */
const compacto = v => v >= 1000 ? (v / 1000).toLocaleString('pt-BR', { maximumFractionDigits: v >= 10000 ? 0 : 1 }) + 'k' : String(Math.round(v));
const mes3 = i => MESES[i].slice(0, 3);

/* pontos: [{ r: rótulo, v: valor ou null (ainda não chegou), on: destaque }]
   bom: 'menos' quando cair é bom (saída), 'mais' quando subir é bom */
function grafico(pontos, opt = {}) {
  const W = 340, H = 196, base = 172, alto = 116, n = pontos.length, vao = W / n, lb = Math.min(40, vao * .58);
  const max = Math.max(1, ...pontos.map(p => p.v || 0)), fmt = opt.fmt || compacto, cor = opt.cor || 'var(--pri)';
  const x = i => +(vao * i + vao / 2).toFixed(1), y = v => +(base - v / max * alto).toFixed(1);
  let barras = '', textos = '', bolas = '', linha = '', solto = true;
  pontos.forEach((p, i) => {
    textos += `<text x="${x(i)}" y="${H - 7}" class="gl${p.on ? ' on' : ''}">${e(p.r)}</text>`;
    if (p.v === null) { solto = true; return; }
    const topo = y(p.v), h = base - topo;
    if (h > 0) barras += `<rect x="${+(x(i) - lb / 2).toFixed(1)}" y="${topo}" width="${+lb.toFixed(1)}" height="${+h.toFixed(1)}" rx="4" fill="${p.on ? e(cor) : 'var(--line2)'}" fill-opacity="${p.on ? .85 : 1}"/>`;
    linha += `${solto ? 'M' : 'L'}${x(i)} ${topo}`; solto = false;
    bolas += `<circle cx="${x(i)}" cy="${topo}" r="${n > 8 ? 2.8 : 3.8}"/>`;
    textos += `<text x="${x(i)}" y="${topo - 8}" class="gv">${p.v ? fmt(p.v) : '0'}</text>`;
    const ant = i ? pontos[i - 1].v : null, d = ant > 0 ? Math.round((p.v - ant) / ant * 100) : 0;
    if (d && p.v > 0) textos += `<text x="${x(i)}" y="${topo - (n > 8 ? 18 : 21)}" class="gp ${(opt.bom === 'menos' ? d < 0 : d > 0) ? 'pos' : 'neg'}">${d > 0 ? '▲' : '▼'}${Math.min(999, Math.abs(d))}%</text>`;
  });
  return `<svg class="grl${n > 8 ? ' denso' : ''}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${e(opt.nome || 'Gráfico')}">
    ${barras}<path class="fio" d="${linha}" style="stroke:${e(cor)}"/><g class="bolas" style="stroke:${e(cor)}">${bolas}</g>${textos}</svg>`;
}

/* ---------- finanças ---------- */
// janela do período atual, a anterior do mesmo tamanho e as colunas do gráfico
function janelas(per, anoModo) {
  const hoje = today(), d = parse(hoje), y = d.getFullYear(), m = d.getMonth();
  const meses = (yy, mm, qtd) => { const ini = ymd(new Date(yy, mm, 1)); return [ini, fimMes(addMonths(ini, qtd - 1).slice(0, 7))]; };
  const colMes = (yy, mm, on) => { const f = meses(yy, mm, 1); return { r: mes3((mm % 12 + 12) % 12), f, on }; };
  const colDia = (ds, r) => ({ r, f: [ds, ds], on: ds === hoje });
  if (per === 'dia') return { atual: [hoje, hoje], ant: [addDays(hoje, -1), addDays(hoje, -1)], nome: 'hoje', antes: 'ontem', passo: 'dia a dia', colunas: [...Array(7)].map((_, i) => { const x = addDays(hoje, i - 6); return colDia(x, dm(x)); }) };
  if (per === 'semana') {
    const seg = addDays(hoje, -((d.getDay() + 6) % 7));
    return { atual: [seg, addDays(seg, 6)], ant: [addDays(seg, -7), addDays(seg, -1)], nome: 'nesta semana', antes: 'semana passada', passo: 'dia a dia', colunas: [...Array(7)].map((_, i) => { const x = addDays(seg, i); return colDia(x, DOWL[DOW[parse(x).getDay()]].slice(0, 3).toLowerCase()); }) };
  }
  if (per === 'mes') return { atual: meses(y, m, 1), ant: meses(y, m - 1, 1), nome: 'em ' + MESES[m], antes: MESES[(m + 11) % 12], passo: 'mês a mês', colunas: [...Array(6)].map((_, i) => colMes(y, m - 5 + i, i === 5)) };
  if (per === 'tri' || per === 'sem') {
    const t = per === 'tri' ? 3 : 6, ini = m - m % t;
    return { atual: meses(y, ini, t), ant: meses(y, ini - t, t), nome: `no ${ini / t + 1}º ${per === 'tri' ? 'trimestre' : 'semestre'}`, antes: per === 'tri' ? 'trimestre anterior' : 'semestre anterior', passo: 'mês a mês', colunas: [...Array(t)].map((_, i) => colMes(y, ini + i, ini + i === m)) };
  }
  const atual = meses(y, 0, 12), porMes = anoModo !== 'ano';
  return { atual, ant: meses(y - 1, 0, 12), nome: 'em ' + y, antes: String(y - 1), passo: porMes ? 'mês a mês' : 'no ano', colunas: porMes ? [...Array(12)].map((_, i) => colMes(y, i, i === m)) : [{ r: String(y), f: atual, on: true }] };
}
function donut(cats, tot) {
  const C = 2 * Math.PI * 70; let acc = 0;
  const arcos = cats.map(([c, v]) => {
    const len = v / tot * C, s = `<circle cx="90" cy="90" r="70" fill="none" stroke="${e(corCat(c))}" stroke-width="28" stroke-dasharray="${Math.max(len - (cats.length > 1 ? 2 : 0), 1).toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-acc).toFixed(2)}"/>`;
    acc += len; return s;
  }).join('');
  const txt = brl(tot);
  return `<svg class="donut" viewBox="0 0 180 180" role="img" aria-label="Saídas por categoria: ${txt}"><g transform="rotate(-90 90 90)"><circle cx="90" cy="90" r="70" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="28"/>${arcos}</g>
    <text x="90" y="91" class="t" style="font-size:${txt.length > 11 ? 14 : 18}px">${txt}</text><text x="90" y="110" class="s">saídas</text></svg>`;
}
function anaFinancas(per = 'mes', anoModo = 'mes') {
  const L = lancs();
  if (!L.length) return vazio('Lance gastos em Finanças pra ver as análises.');
  const J = janelas(per, anoModo), hoje = today();
  const entre = f => L.filter(l => { const d = String(l.data).slice(0, 10); return d >= f[0] && d <= f[1]; });
  const soma = (f, ent) => entre(f).filter(l => (l.tipo === 'entrada') === ent).reduce((s, l) => s + num(l.valor), 0);
  const saiu = soma(J.atual, false), entrou = soma(J.atual, true), saiuAnt = soma(J.ant, false), entrouAnt = soma(J.ant, true);
  const delta = (v, a, bomMenos) => { if (!a) return ''; const d = Math.round((v - a) / a * 100); return d ? `<span class="${(bomMenos ? d < 0 : d > 0) ? 'pos' : 'neg'}">${d > 0 ? '▲' : '▼'} ${Math.abs(d)}% vs ${J.antes}</span>` : `igual a ${J.antes}`; };
  const serie = ent => J.colunas.map(c => ({ r: c.r, on: c.on, v: c.f[0] > hoje ? null : soma(c.f, ent) }));
  const bloco = (titulo, pontos, bom, cor) => `<div class="lbl">${titulo} ${J.passo}</div><div class="card">${pontos.some(p => p.v) ? grafico(pontos, { bom, cor, nome: titulo + ' ' + J.passo }) : '<div class="sm mut">Nada nesse período.</div>'}</div>`;
  const porCat = f => { const c = {}; entre(f).filter(l => l.tipo !== 'entrada').forEach(l => { const k = l.categoria || 'Outros'; c[k] = (c[k] || 0) + num(l.valor); }); return c; };
  const agora = porCat(J.atual), antes = porCat(J.ant), cats = Object.entries(agora).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]);
  return `<div class="kpis">${numero(brl0(saiu), 'saiu ' + J.nome, delta(saiu, saiuAnt, true))}${numero(brl0(entrou), 'entrou ' + J.nome, delta(entrou, entrouAnt, false))}${numero(brl0(entrou - saiu), 'sobra', 'entradas − saídas')}</div>
  ${bloco('Saídas', serie(false), 'menos', 'var(--neg,#FF4D5E)')}
  ${bloco('Entradas', serie(true), 'mais', 'var(--pos)')}
  <div class="lbl">Por categoria · ${J.nome}</div><div class="card">${cats.length ? donut(cats, saiu) + cats.map(([c, v]) => {
    const a = antes[c] || 0, d = a ? Math.round((v - a) / a * 100) : 0;
    return `<div class="catl"><i class="pt" style="background:${e(corCat(c))}"></i><span class="sp">${e(c)}${d ? ` <small class="${d < 0 ? 'pos' : 'neg'}">${d > 0 ? '▲' : '▼'}${Math.abs(d)}%</small>` : ''}</span><b>${brl(v)}</b><span class="mut">${pct(v, saiu)}%</span></div>`;
  }).join('') : '<div class="sm mut">Nenhum gasto nesse período.</div>'}</div>`;
}

/* ---------- hábitos, saúde, rotina e evolução: o ano mês a mês ---------- */
function porMesDoAno(aba) {
  const hoje = today(), y = hoje.slice(0, 4), agora = +hoje.slice(5, 7) - 1;
  const pontos = [...Array(12)].map((_, i) => {
    const m = `${y}-${pad(i + 1)}`, dias = [];
    for (let x = m + '-01'; x <= fimMes(m) && x <= hoje; x = addDays(x, 1)) dias.push(x);
    let v = null;
    if (dias.length) {
      if (aba === 'evo') v = diasMexidos(dias);
      else { const c = aba === 'hab' ? contaHab(dias) : aba === 'saude' ? contaSaude(dias) : contaRotina(dias); v = c.plan ? pct(c.fz, c.plan) : null; }
    }
    return { r: mes3(i), v, on: i === agora };
  });
  const evo = aba === 'evo', titulo = evo ? 'Dias em que você mexeu, mês a mês' : 'Cumprido mês a mês';
  return `<div class="lbl">${titulo}</div><div class="card">${pontos.some(p => p.v) ? grafico(pontos, { bom: 'mais', cor: 'var(--acc)', fmt: evo ? v => String(v) : v => v + '%', nome: titulo }) : '<div class="sm mut">Nada registrado este ano ainda.</div>'}</div>`;
}
